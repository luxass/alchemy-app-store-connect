import { AppleHttp } from "./AppleHttp.js";
import { signIn, verifySession, type SecretPrompt } from "./AppleLogin.js";
import { businessAgreements } from "./BusinessAgreements.js";
import { destroyDeveloperKey, type DestroyDeveloperKey } from "./DestroyDeveloperKey.js";
import { httpTransport } from "./HttpTransport.js";
import {
  iris,
  webAccount,
  WebFailure,
  type AppProps,
  type AppRecord,
  type WebAccount,
} from "./Iris.js";
import { withNativeSession } from "./NativeSessionStore.js";
import { webOperations, type Permissions, type WebRequest } from "./Operations.js";
import { developerPortal, developerTeams } from "./Portal.js";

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
  if (options.teamId !== undefined && !/^[A-Z0-9]{10}$/.test(options.teamId))
    throw new WebFailure("Check the ten-character APPLE_TEAM_ID.");
  return account;
}

export async function authenticatedSession(
  options: NativeOptions,
  prompts: ApplePrompts,
  signal?: AbortSignal,
  refresh = false,
) {
  const account = nativeAccount(options);
  return withNativeSession(account, async (cache) => {
    const saved = refresh ? undefined : await cache.load();
    if (saved) {
      const existing = new AppleHttp(saved, signal);
      if (await verifySession(existing, account)) return existing;
      await cache.clear();
    }
    const http = new AppleHttp(undefined, signal);
    await signIn(http, account.account, prompts.secret, signal);
    if (!(await verifySession(http, account, true)))
      throw new WebFailure("Could not verify the new Apple session.");
    await cache.save(http.serialize());
    return http;
  });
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
  async function connect() {
    const http = await authenticatedSession({ ...account, teamId }, prompts);
    const transport = httpTransport(http);
    const api = iris(transport, account);
    const contracts = businessAgreements(transport, account);
    const approve = async (description: string, signal?: AbortSignal, directory?: string) => {
      if (!directory)
        throw new WebFailure(
          "Declare privateKey: Apple.PrivateKey.file({ directory }) before creating a key.",
        );
      signal?.throwIfAborted();
      const scope = `provider ${account.providerId}${teamId ? `, team ${teamId}` : ""}`;
      if (
        !(await prompts.confirm(
          `Create ${description} for ${account.account} (${scope}) and save the only private copy in ${JSON.stringify(directory)}?`,
        ))
      )
        throw new WebFailure("Apple key creation not confirmed.");
      return directory;
    };
    const connectOnly = webOperations(api, undefined, permissions, contracts.list, approve);
    let portal: ReturnType<typeof webOperations> | undefined;
    let keys: ReturnType<typeof webOperations> | undefined;
    return async (request: NativeRequest, signal: AbortSignal) => {
      signal.throwIfAborted();
      const op = request.operation;
      if (op === "removeApp") {
        if (options.permissions?.removeApps !== true)
          throw new WebFailure(
            "Set login.permissions.removeApps to allow interactive app removal.",
          );
        await api.removeApp(
          request.app,
          request.props,
          request.createdByProviderId,
          prompts.confirmRemoval,
          signal,
        );
        return true;
      }
      if (
        op === "get" ||
        op === "find" ||
        op === "create" ||
        op === "getAppTransferStatus" ||
        op === "listBusinessAgreements" ||
        (op === "listKeys" && request.kind === "apiKey") ||
        ((op === "findManagedKey" || op === "createKey") &&
          (request.props.kind === "individualApiKey" || request.props.kind === "apiKey"))
      )
        return connectOnly(request, teamId, signal);
      if (!teamId) throw new WebFailure("Set APPLE_TEAM_ID to the Developer Program team ID.");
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
      if (!portal || !keys) {
        const teams = await developerTeams(transport);
        if (teams.filter((team) => team.teamId === teamId).length !== 1)
          throw new WebFailure("The Apple Account cannot access the configured Developer team.");
        const writable =
          permissions.addAssignments || permissions.createIdentifiers || permissions.replaceDomains;
        portal = webOperations(
          api,
          developerPortal(transport, account, teamId, writable ? "identifiers" : "read"),
          permissions,
          contracts.list,
        );
        keys = webOperations(
          api,
          developerPortal(transport, account, teamId, "keys"),
          permissions,
          contracts.list,
          approve,
        );
      }
      signal.throwIfAborted();
      if (op === "updateServiceIdDomains" && permissions.replaceDomains) {
        if (
          !(await prompts.confirm(
            `Replace the full Sign in with Apple domain and return URL lists for Services ID ${JSON.stringify(request.props.serviceId)} on team ${teamId}?`,
          ))
        )
          throw new WebFailure("Services ID domain changes not confirmed.");
        signal.throwIfAborted();
      }
      return (op === "createKey" || op === "findManagedKey" || op === "listKeys" ? keys : portal)(
        request,
        teamId,
        signal,
      );
    };
  }
  let connection: ReturnType<typeof connect> | undefined;
  let queue = Promise.resolve();
  return (request: NativeRequest, signal: AbortSignal) => {
    const result = queue.then(async () => {
      signal.throwIfAborted();
      connection ??= connect();
      return (await connection)(request, signal);
    });
    queue = result.then(
      () => undefined,
      () => undefined,
    );
    return result;
  };
}
