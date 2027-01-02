import { lstat } from "node:fs/promises";
import { request } from "node:http";
import { basename, dirname, isAbsolute } from "node:path";

import { Context, Data, Effect } from "effect";

import type { AgreementsStatus } from "./Agreements.js";
import type { AppTransferStatus } from "./AppTransfer.js";
import type { AssignmentLookup, AssignmentProps, AssignmentSummary } from "./Assignments.js";
import type { BusinessAgreement } from "./BusinessAgreements.js";
import type { DestroyDeveloperKey } from "./DestroyDeveloperKey.js";
import type { DomainProps, DomainRecord } from "./DomainGraph.js";
import type {
  BundleRecord,
  IdentifierKind,
  IdentifierProps,
  IdentifierRecord,
} from "./Identifiers.js";
import { WebFailure, webAccount, type AppProps, type AppRecord, type WebAccount } from "./Iris.js";
import type { KeyProps } from "./KeyManagement.js";
import type { KeyKind, KeyRecord } from "./Keys.js";
import type { NativeRequest, nativeOperations } from "./NativeSession.js";
import type { WebRequest, WebResult } from "./Operations.js";
import type { WebsitePushProps, WebsitePushRecord } from "./WebsitePushApi.js";

export class AppleWebError extends Data.TaggedError("AppleWebError")<{ message: string }> {}

export interface WebOptions extends WebAccount {
  /** Private local socket printed by apple-web login. Defaults to APPLE_WEB_SOCKET. */
  socket?: string;
  /** Required for Apple Developer portal operations. Not the numeric provider ID. */
  teamId?: string;
}

async function verifySocket(path: string | undefined) {
  if (!path || !isAbsolute(path) || basename(path) !== "session.sock") {
    throw new WebFailure("Set APPLE_WEB_SOCKET to the path printed by apple-web login.");
  }
  const dir = await lstat(dirname(path));
  const socket = await lstat(path);
  if (
    !dir.isDirectory() ||
    !socket.isSocket() ||
    dir.uid !== process.getuid?.() ||
    socket.uid !== dir.uid ||
    dir.mode & 0o077
  ) {
    throw new WebFailure("Apple web sessions require a private, user-owned socket directory.");
  }
  return path;
}

function send<T extends WebResult>(
  socketPath: string,
  options: WebOptions,
  operation: WebRequest,
  signal: AbortSignal,
) {
  const account = webAccount(options);
  return new Promise<T>((resolve, reject) => {
    const req = request(
      {
        socketPath,
        path: "/web",
        method: "POST",
        agent: false,
        signal: AbortSignal.any([signal, AbortSignal.timeout(180_000)]),
        headers: { "Content-Type": "application/json" },
      },
      (response) => {
        let body = "";
        response.setEncoding("utf8");
        response.on("error", reject);
        response.on("data", (chunk) => {
          body += chunk;
        });
        response.on("end", () => {
          try {
            const result = JSON.parse(body);
            if (response.statusCode !== 200) return reject(new WebFailure(result.error));
            if (!Object.hasOwn(result, "value") && operation.operation !== "find")
              throw new WebFailure("Missing web operation result.");
            resolve(result.value);
          } catch (error) {
            reject(error);
          }
        });
      },
    );
    req.on("error", reject);
    req.end(JSON.stringify({ account, teamId: options.teamId, operation }));
  });
}

export function webClient(options: WebOptions, native?: ReturnType<typeof nativeOperations>) {
  const run = <T extends WebResult>(operation: NativeRequest) =>
    Effect.tryPromise({
      try: async (signal) => {
        if (native) return (await native(operation, signal)) as T;
        if (operation.operation === "destroyDeveloperKey" || operation.operation === "removeApp")
          throw new WebFailure("App and key removal require native Apple login.");
        if (!options.providerId)
          throw new WebFailure(
            "Configure an AppStoreConnect profile or set APPLE_ACCOUNT and APPLE_PROVIDER_ID for private Apple resources.",
          );
        if (operation.operation === "createKey" && operation.props.privateKey !== undefined)
          throw new WebFailure(
            "Use native login for a declared key directory. Browser login prompts for the directory separately.",
          );
        const socket = await verifySocket(options.socket ?? process.env.APPLE_WEB_SOCKET);
        return send<T>(socket, options, operation, signal);
      },
      catch: (error) =>
        new AppleWebError({
          message:
            error instanceof WebFailure
              ? error.message
              : native
                ? "Native Apple request failed. Check Apple before retrying a write."
                : "Apple web session unavailable. Check App Store Connect before retrying and run apple-web login.",
        }),
    });
  const listBundleIds = () => run<BundleRecord[]>({ operation: "listBundleIds" });
  const listIdentifiers = (kind: IdentifierKind) =>
    run<IdentifierRecord[]>({ operation: "listIdentifiers", kind });
  const listKeys = (kind: KeyKind) => run<KeyRecord[]>({ operation: "listKeys", kind });
  return {
    teamId: options.teamId,
    providerId: options.providerId,
    findManagedKey: (props: KeyProps) =>
      run<{ keyId: string | null }>({ operation: "findManagedKey", props }).pipe(
        Effect.map(({ keyId }) => keyId),
      ),
    createKey: (props: KeyProps) =>
      run<{ keyId: string }>({ operation: "createKey", props }).pipe(
        Effect.map(({ keyId }) => keyId),
      ),
    getAgreementsStatus: () => run<AgreementsStatus>({ operation: "getAgreementsStatus" }),
    listBusinessAgreements: () => run<BusinessAgreement[]>({ operation: "listBusinessAgreements" }),
    findApp: (bundleId: string) => run<AppRecord | undefined>({ operation: "find", bundleId }),
    getAppTransferStatus: (appId: string) =>
      run<AppTransferStatus>({ operation: "getAppTransferStatus", appId }),
    getApp: (id: string) => run<AppRecord>({ operation: "get", id }),
    removeApp: (app: AppRecord, props: AppProps, createdByProviderId?: number) =>
      run<boolean>({ operation: "removeApp", app, props, createdByProviderId }).pipe(Effect.asVoid),
    createApp: (props: AppProps) => run<AppRecord>({ operation: "create", props }),
    getServiceIdDomains: (serviceId: string) =>
      run<DomainRecord>({ operation: "getServiceIdDomains", serviceId }),
    updateServiceIdDomains: (props: DomainProps, expectedRevision: string) =>
      run<DomainRecord>({
        operation: "updateServiceIdDomains",
        props,
        expectedRevision,
      }),
    listBundleIds,
    findBundleId: (identifier: string, platform?: string) =>
      listBundleIds().pipe(
        Effect.flatMap((rows) => {
          const matches = rows.filter(
            (row) =>
              row.identifier === identifier &&
              (platform === undefined || row.platform === platform),
          );
          if (matches.length > 1)
            return Effect.fail(
              new AppleWebError({ message: "Ambiguous bundle ID. Specify a unique platform." }),
            );
          return Effect.succeed(matches.at(0));
        }),
      ),
    listWebsitePushIds: () => run<WebsitePushRecord[]>({ operation: "listWebsitePushIds" }),
    getWebsitePushId: (id: string) => run<WebsitePushRecord>({ operation: "getWebsitePushId", id }),
    createWebsitePushId: (props: WebsitePushProps) =>
      run<WebsitePushRecord>({ operation: "createWebsitePushId", props }),
    listIdentifiers,
    findIdentifier: (kind: IdentifierKind, identifier: string) =>
      listIdentifiers(kind).pipe(
        Effect.map((rows) => rows.find((row) => row.identifier === identifier)),
      ),
    createIdentifier: (kind: IdentifierKind, props: IdentifierProps) =>
      run<IdentifierRecord>({ operation: "createIdentifier", kind, props }),
    destroyDeveloperKey: (request: Omit<DestroyDeveloperKey, "operation">) =>
      run<boolean>({ ...request, operation: "destroyDeveloperKey" }).pipe(Effect.asVoid),
    listKeys,
    findKey: (kind: KeyKind, id: string) =>
      listKeys(kind).pipe(Effect.map((rows) => rows.find((row) => row.id === id))),
    inspectAssignments: (bundleId: string) =>
      run<AssignmentSummary[]>({ operation: "inspectAssignments", bundleId }),
    listAssignments: (props: AssignmentLookup) =>
      run<AssignmentProps[]>({ operation: "listAssignments", props }),
    hasAssignment: (props: AssignmentProps) => run<boolean>({ operation: "hasAssignment", props }),
    addAssignment: (props: AssignmentProps) => run<boolean>({ operation: "addAssignment", props }),
  };
}

export class AppleWebApi extends Context.Service<AppleWebApi, ReturnType<typeof webClient>>()(
  "AppStoreConnect.Web.Api",
) {}
