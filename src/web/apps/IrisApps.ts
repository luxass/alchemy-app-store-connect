import type { IrisCall } from "../Iris.js";
import { WebFailure, field, object, completeCollection, type WebAccount } from "../WebAccount.js";
import { checkAppAvailability, checkRemovalState } from "./AppRemoval.js";
import { appTransferStatus } from "./AppTransfer.js";

export interface AppProps {
  bundleId: string;
  sku: string;
  name: string;
  primaryLocale: string;
  platform: "IOS" | "MAC_OS" | "TV_OS" | "UNIVERSAL";
  versionString: string;
  companyName?: string;
}

export interface AppRecord {
  id: string;
  bundleId: string;
  sku: string;
  name: string;
  primaryLocale: string;
  removed?: boolean;
}

function appRecord(value: unknown): AppRecord {
  const { type, id, attributes } = object(value);
  if (type !== "apps" || !/^\d+$/u.test(field(id)))
    throw new WebFailure("Invalid Apple app identity.");
  const { bundleId, sku, name, primaryLocale, removed } = object(attributes);
  return {
    id: field(id),
    bundleId: field(bundleId),
    sku: field(sku),
    name: field(name),
    primaryLocale: field(primaryLocale),
    ...(typeof removed === "boolean" && { removed }),
  };
}

function createDocument(props: AppProps) {
  const {
    platform,
    versionString,
    bundleId,
    name,
    primaryLocale: locale,
    companyName,
    sku,
  } = props;
  if (!["IOS", "TV_OS", "MAC_OS", "UNIVERSAL"].includes(platform))
    throw new WebFailure("Unsupported initial platform.");
  const version = { type: "appStoreVersions", id: "${new-appStoreVersion}" };
  const versionLocale = {
    type: "appStoreVersionLocalizations",
    id: "${new-appStoreVersionLocalization}",
  };
  const info = { type: "appInfos", id: "${new-appInfo}" };
  const infoLocale = { type: "appInfoLocalizations", id: "${new-appInfoLocalization}" };
  return {
    data: {
      type: "apps",
      attributes: {
        bundleId: field(bundleId),
        sku: field(sku),
        primaryLocale: field(locale),
        companyName: companyName === undefined ? undefined : field(companyName),
      },
      relationships: { appStoreVersions: { data: [version] }, appInfos: { data: [info] } },
    },
    included: [
      {
        ...version,
        attributes: { platform, versionString: field(versionString) },
        relationships: { appStoreVersionLocalizations: { data: [versionLocale] } },
      },
      { ...versionLocale, attributes: { locale } },
      { ...info, relationships: { appInfoLocalizations: { data: [infoLocale] } } },
      { ...infoLocale, attributes: { locale, name: field(name) } },
    ],
  };
}

export type AppRequest =
  | { operation: "find"; bundleId: string }
  | { operation: "get"; id: string }
  | { operation: "create"; props: AppProps };

async function find(call: IrisCall, bundleId: string) {
  const query = new URLSearchParams({ "filter[bundleId]": field(bundleId) });
  const data = completeCollection(
    await call(`apps?${query.toString()}`),
    "Incomplete Apple app lookup.",
  );
  // Iris can return sibling identifiers for the same filter. Never choose by position.
  const matches = data.map((item) => appRecord(item)).filter((app) => app.bundleId === bundleId);
  if (matches.length > 1) throw new WebFailure("Multiple Apple apps match this exact bundle ID.");
  return matches[0];
}

async function get(call: IrisCall, id: string) {
  if (!/^\d+$/u.test(field(id))) throw new WebFailure("Invalid app ID.");
  const app = appRecord(object(await call(`apps/${id}`)).data);
  if (app.id !== id) throw new WebFailure("Apple returned a different app ID.");
  return app;
}

async function removableApp(call: IrisCall, app: AppRecord, managed: boolean) {
  const path = "apps/" + app.id;
  const { data, included } = object(await call(path + "?include=displayableVersions"));
  const live = appRecord(data);
  if (
    live.id !== app.id ||
    live.bundleId !== app.bundleId ||
    live.sku !== app.sku ||
    live.removed === undefined
  )
    throw new WebFailure("Cannot verify app identity or removal status.");
  if (live.removed) return live;
  if (!managed)
    throw new WebFailure(
      "Remove adopted or previously untracked apps manually in App Store Connect.",
    );
  checkRemovalState(data, included);
  await checkAppAvailability(await call(path + "/appAvailabilityV2"), (route) =>
    call(route, "GET", undefined, "v2"),
  );

  return live;
}

function appRemoval(call: IrisCall, account: WebAccount) {
  const attempted = new Set<string>();
  return async function removeApp(
    app: AppRecord,
    props: AppProps,
    createdByProviderId: number | undefined,
    confirm: (message: string) => Promise<string>,
    signal: AbortSignal,
  ) {
    if (
      !/^\d+$/u.test(field(app.id)) ||
      app.bundleId !== props.bundleId ||
      app.sku !== props.sku ||
      (createdByProviderId !== undefined && createdByProviderId !== account.providerId)
    )
      throw new WebFailure("The app provider, bundle ID or SKU changed.");
    const live = await removableApp(call, app, createdByProviderId === account.providerId);
    if (live.removed === true) return;
    signal.throwIfAborted();
    const token = "REMOVE " + app.id;
    const answer = await confirm(
      `Remove ${JSON.stringify(live.name)} (${JSON.stringify(live.bundleId)}, provider ${account.providerId})? This releases the name, prevents SKU reuse and may prevent bundle ID reuse. Type ${token} to confirm:`,
    );
    signal.throwIfAborted();
    if (answer !== token) throw new WebFailure("App removal not confirmed.");
    if (attempted.has(token))
      throw new WebFailure("Removal already attempted. Check App Store Connect.");
    attempted.add(token);
    try {
      await call("apps/" + app.id, "PATCH", {
        data: { type: "apps", id: app.id, attributes: { removed: true } },
      });
      const verified = await get(call, app.id);
      if (
        verified.bundleId !== app.bundleId ||
        verified.sku !== app.sku ||
        verified.removed !== true
      )
        throw new WebFailure("Apple did not confirm removal of the expected app.");
    } catch {
      throw new WebFailure(
        "Could not confirm app removal. Check App Store Connect before retrying.",
      );
    }
  };
}

export function irisApps(call: IrisCall, account: WebAccount) {
  const attempted = new Set<string>();
  return {
    removeApp: appRemoval(call, account),
    transferStatus(appId: string) {
      return appTransferStatus(appId, call);
    },
    async app(request: AppRequest, allowCreation: boolean) {
      switch (request.operation) {
        case "find":
          return find(call, request.bundleId);
        case "get":
          return get(call, request.id);
        case "create": {
          if (!allowCreation)
            throw new WebFailure(
              "Read-only session. Sign in with --allow-app-creation to create apps.",
            );
          const { props } = request;
          const body = createDocument(props);
          if (await find(call, props.bundleId))
            throw new WebFailure("App already exists. Review it before adoption.");
          if (attempted.has(props.bundleId))
            throw new WebFailure(
              "Creation already attempted. Check Apple before signing in again.",
            );
          attempted.add(props.bundleId);
          try {
            const created = object(object(await call("apps", "POST", body)).data);
            if (created.type !== "apps") throw new WebFailure("Unexpected resource type.");
            const live = await get(call, field(created.id));
            if (live.bundleId !== props.bundleId || live.sku !== props.sku)
              throw new WebFailure("App identity mismatch.");
            return live;
          } catch {
            throw new WebFailure(
              "App creation could not be confirmed. Check App Store Connect before retrying.",
            );
          }
        }
        default:
          throw new WebFailure("Unsupported app operation.");
      }
    },
  };
}
