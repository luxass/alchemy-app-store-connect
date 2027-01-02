import { businessAgreements } from "../agreements/BusinessAgreements.js";
import { AppleHttp } from "../auth/AppleHttp.js";
import { signIn, verifySession, type SecretPrompt } from "../auth/AppleLogin.js";
import { sessionQueue, withNativeSession } from "../auth/NativeSessionStore.js";
import {
  iris,
  webAccount,
  WebFailure,
  type AppProps,
  type AppRecord,
  type WebAccount,
} from "../Iris.js";
import { destroyDeveloperKey, type DestroyDeveloperKey } from "../keys/DestroyDeveloperKey.js";
import type { KeyApproval } from "../keys/KeyManagement.js";
import { developerPortal, developerTeams } from "../Portal.js";
import { httpTransport } from "./HttpTransport.js";
import { webOperations, type Permissions, type WebRequest } from "./Operations.js";

export interface NativeOptions extends WebAccount {
  teamId?: string;
  /** Private writes are disabled unless separately allowed. Key creation always prompts. */
  permissions?: Partial<Permissions> & { revokeDeveloperKeys?: boolean; removeApps?: boolean };
}

export interface ApplePrompts {
  secret: SecretPrompt;
  confirm(message: string): Promise<boolean>;
  confirmRemoval(this: void, message: string): Promise<string>;
}

export type NativeRequest =
  | WebRequest
  | DestroyDeveloperKey
  | {
      operation: "removeApp";
      app: AppRecord;
      props: AppProps;
      createdByProviderId?: number;
    };

export function nativeAccount(options: NativeOptions) {
  const account = webAccount(options);
  if (!/^[^\s@\p{Cc}]+@[^\s@\p{Cc}]+$/u.test(account.account))
    throw new WebFailure("Set APPLE_ACCOUNT to the Apple Account email.");
  if (options.teamId !== undefined && !/^[A-Z0-9]{10}$/u.test(options.teamId))
    throw new WebFailure("Check the ten-character APPLE_TEAM_ID.");
  return account;
}

export async function verifiedSavedSession(
  saved: string | undefined,
  account: WebAccount,
  signal?: AbortSignal,
) {
  if (saved === undefined || saved === "") return null;
  const http = new AppleHttp(saved, signal);
  return (await verifySession(http, account)) ? http : null;
}

export async function authenticatedSession(
  options: NativeOptions,
  prompts: ApplePrompts,
  signal?: AbortSignal,
  refresh = false,
) {
  const account = nativeAccount(options);
  const session = await withNativeSession(account, async (cache) => {
    if (!refresh) {
      const saved = await cache.load();
      const existing = await verifiedSavedSession(saved, account, signal);
      if (existing) return existing;
      if (saved !== undefined && saved !== "") await cache.clear();
    }
    const http = new AppleHttp(undefined, signal);
    await signIn(http, account.account, prompts.secret, signal);
    if (!(await verifySession(http, account, true)))
      throw new WebFailure("Could not verify the new Apple session.");
    await cache.save(http.serialize());
    return http;
  });
  return session;
}

function keyApproval(
  account: WebAccount,
  teamId: string | undefined,
  prompts: ApplePrompts,
): KeyApproval {
  return async (description, signal, directory) => {
    if (directory === undefined || directory === "")
      throw new WebFailure(
        "Declare privateKey: Apple.PrivateKey.file({ directory }) before creating a key.",
      );
    signal?.throwIfAborted();
    const scope = `provider ${account.providerId}${teamId === undefined ? "" : `, team ${teamId}`}`;
    if (
      !(await prompts.confirm(
        `Create ${description} for ${account.account} (${scope}) and save the only private copy in ${JSON.stringify(directory)}?`,
      ))
    )
      throw new WebFailure("Apple key creation not confirmed.");
    return directory;
  };
}

function usesConnectOnly(request: WebRequest) {
  const op = request.operation;
  return (
    op === "get" ||
    op === "find" ||
    op === "create" ||
    op === "getAppTransferStatus" ||
    op === "listBusinessAgreements" ||
    (op === "listKeys" && request.kind === "apiKey") ||
    ((op === "findManagedKey" || op === "createKey") &&
      (request.props.kind === "individualApiKey" || request.props.kind === "apiKey"))
  );
}

function nativeClients(
  account: WebAccount,
  http: AppleHttp,
  permissions: Permissions,
  approve: KeyApproval,
) {
  const transport = httpTransport(http);
  const api = iris(transport, account);
  const contracts = businessAgreements(transport, account);
  const connectOnly = webOperations(api, undefined, permissions, contracts.list, approve);
  async function developerClients(teamId: string) {
    const teams = await developerTeams(transport);
    if (teams.filter((team) => team.teamId === teamId).length !== 1)
      throw new WebFailure("The Apple Account cannot access the configured Developer team.");
    const writable =
      permissions.addAssignments || permissions.createIdentifiers || permissions.replaceDomains;
    const portal = webOperations(
      api,
      developerPortal(transport, account, teamId, writable ? "identifiers" : "read"),
      permissions,
      contracts.list,
    );
    const keys = webOperations(
      api,
      developerPortal(transport, account, teamId, "keys"),
      permissions,
      contracts.list,
      approve,
    );
    return { portal, keys };
  }
  return { api, transport, connectOnly, developerClients };
}

async function confirmDomainUpdate(serviceId: string, teamId: string, prompts: ApplePrompts) {
  if (
    !(await prompts.confirm(
      `Replace the full Sign in with Apple domain and return URL lists for Services ID ${JSON.stringify(serviceId)} on team ${teamId}?`,
    ))
  )
    throw new WebFailure("Services ID domain changes not confirmed.");
}

async function connectNative(
  account: WebAccount,
  teamId: string | undefined,
  options: NativeOptions,
  permissions: Permissions,
  prompts: ApplePrompts,
) {
  const http = await authenticatedSession({ ...account, teamId }, prompts);
  const approve = keyApproval(account, teamId, prompts);
  const clients = nativeClients(account, http, permissions, approve);
  const runDeveloper = developerHandler(clients, permissions, prompts);
  const { api, transport, connectOnly } = clients;
  return async (request: NativeRequest, signal: AbortSignal) => {
    signal.throwIfAborted();
    const op = request.operation;
    if (op === "removeApp") {
      if (options.permissions?.removeApps !== true)
        throw new WebFailure("Set login.permissions.removeApps to allow interactive app removal.");
      await api.removeApp(
        request.app,
        request.props,
        request.createdByProviderId,
        prompts.confirmRemoval,
        signal,
      );
      return true;
    }
    if (op !== "destroyDeveloperKey" && usesConnectOnly(request))
      return connectOnly(request, teamId, signal);
    if (teamId === undefined || teamId === "")
      throw new WebFailure("Set APPLE_TEAM_ID to the Developer Program team ID.");
    if (op === "destroyDeveloperKey") {
      if (options.permissions?.revokeDeveloperKeys !== true)
        throw new WebFailure(
          "Set login.permissions.revokeDeveloperKeys to allow interactive revocation.",
        );
      await destroyDeveloperKey(
        transport,
        account,
        teamId,
        request,
        prompts.confirmRemoval,
        signal,
      );
      return true;
    }
    return runDeveloper(request, teamId, signal);
  };
}

function developerHandler(
  { developerClients }: ReturnType<typeof nativeClients>,
  permissions: Permissions,
  prompts: ApplePrompts,
) {
  let developer: Awaited<ReturnType<typeof developerClients>> | undefined;
  return async (request: WebRequest, teamId: string, signal: AbortSignal) => {
    developer ??= await developerClients(teamId);
    signal.throwIfAborted();
    const op = request.operation;
    if (op === "updateServiceIdDomains" && permissions.replaceDomains) {
      await confirmDomainUpdate(request.props.serviceId, teamId, prompts);
      signal.throwIfAborted();
    }
    const run =
      op === "createKey" || op === "findManagedKey" || op === "listKeys"
        ? developer.keys
        : developer.portal;
    return run(request, teamId, signal);
  };
}

// A client is scoped to one Alchemy provider layer. Serialize actions so session updates,
// one-time confirmations and replay guards are shared by concurrent resources.
export function nativeOperations(options: NativeOptions, prompts: ApplePrompts) {
  const account = nativeAccount(options);
  const { teamId } = options;
  const permissions: Permissions = {
    createApps: options.permissions?.createApps === true,
    createIdentifiers: options.permissions?.createIdentifiers === true,
    addAssignments: options.permissions?.addAssignments === true,
    replaceDomains: options.permissions?.replaceDomains === true,
  };
  let connection: ReturnType<typeof connectNative> | undefined;
  const queue = sessionQueue();
  return (request: NativeRequest, signal: AbortSignal) =>
    queue.enqueue(async () => {
      signal.throwIfAborted();
      connection ??= connectNative(account, teamId, options, permissions, prompts);
      return (await connection)(request, signal);
    });
}
