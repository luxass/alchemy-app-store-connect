# @luxass/alchemy-app-store-connect

Manage App Store Connect and Apple Developer resources with [Alchemy](https://alchemy.run) v2. Define bundle IDs, TestFlight groups, subscriptions and App Store metadata in TypeScript. Preview changes before you deploy them.

**Beta.** The default provider uses Apple's public API. The optional web provider uses unofficial endpoints that Apple can change without notice. Neither requires the App Store Connect CLI (`asc`) or Fastlane.

## Table of contents

- [Features](#features)
- [Installation](#installation)
- [Authentication](#authentication)
- [Quick start](#quick-start)
- [Common workflows](#common-workflows)
  - [Bundle IDs and capabilities](#bundle-ids-and-capabilities)
  - [TestFlight groups and testers](#testflight-groups-and-testers)
  - [Subscriptions and relationships](#subscriptions-and-relationships)
  - [App Store metadata](#app-store-metadata)
  - [Screenshots, previews and other media](#screenshots-previews-and-other-media)
- [Resource coverage](#resource-coverage)
  - [Read-only records and explicit actions](#read-only-records-and-explicit-actions)
- [Adoption and retention](#adoption-and-retention)
- [Web provider](#web-provider)
  - [Verify sign-in without changing an app](#verify-sign-in-without-changing-an-app)
  - [Use the web provider](#use-the-web-provider)
  - [Apple Developer portal](#apple-developer-portal)
  - [Sign in with Apple domains](#sign-in-with-apple-domains)
  - [Key metadata and interactive commands](#key-metadata-and-interactive-commands)
- [Public API client](#public-api-client)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

## Features

| If you want to…                                      | Import                                     | Authentication                  |
| ---------------------------------------------------- | ------------------------------------------ | ------------------------------- |
| Manage resources in an Alchemy stack                 | `@luxass/alchemy-app-store-connect`        | App Store Connect API key       |
| Call the API directly with Effect                    | `@luxass/alchemy-app-store-connect/client` | App Store Connect API key       |
| Manage Services IDs, App Groups or iCloud containers | `@luxass/alchemy-app-store-connect/web`    | Interactive Apple Account login |

The public provider supports 95 managed resources and 107 read-only lookups. The Effect client covers 1,342 public API operations. Use it for individual requests that should not run as part of a deployment.

## Installation

Use Node.js 24 or later and an ESM project. The first beta targets `alchemy@2.0.0-beta.88` and `effect@~4.2.0`. The Alchemy CLI on Node.js also needs `@effect/platform-node`.

Until the first npm release, build the package from a checkout of this repository:

```sh
pnpm install --frozen-lockfile
pnpm pack
```

In your Alchemy project, replace the path with the tarball that `pnpm pack` produced:

```sh
pnpm add /path/to/luxass-alchemy-app-store-connect-0.1.0-beta.0.tgz \
  alchemy@2.0.0-beta.88 effect@4.2.1 @effect/platform-node@4.2.1
```

After the beta is published, use `@luxass/alchemy-app-store-connect@next` instead of the tarball path.

## Authentication

Choose **one** of the following API key types. For a team key, open [App Store Connect → Users and Access → Integrations](https://appstoreconnect.apple.com/access/integrations/api). For an individual key, open your account profile. Use a key with access to the app you want to manage.

**Team key**

```sh
export APP_STORE_CONNECT_KEY_TYPE=team
export APP_STORE_CONNECT_KEY_ID="YOUR_KEY_ID"
export APP_STORE_CONNECT_ISSUER_ID="YOUR_ISSUER_ID"
export APP_STORE_CONNECT_PRIVATE_KEY="$(cat /path/to/AuthKey.p8)"
```

**Individual key**

```sh
export APP_STORE_CONNECT_KEY_TYPE=individual
export APP_STORE_CONNECT_KEY_ID="YOUR_KEY_ID"
export APP_STORE_CONNECT_PRIVATE_KEY="$(cat /path/to/AuthKey.p8)"
```

The private key variable holds the PEM contents, not a file path. Keep the `.p8` file out of version control. In CI, supply its contents through your secret store. Individual keys do not use an issuer ID.

## Quick start

This [example](examples/alchemy.run.ts) looks up an existing app and manages one TestFlight group. Save it as `alchemy.run.ts` in your project and replace `dev.example.app` with the app's bundle identifier.

```ts
import * as Apple from "@luxass/alchemy-app-store-connect";
import * as Alchemy from "alchemy";
import { Effect } from "effect";

export default Alchemy.Stack(
  "TestFlight",
  { providers: Apple.providers(), state: Alchemy.localState() },
  Effect.gen(function* () {
    const app = Apple.App.lookup({ bundleId: "dev.example.app" });
    const group = yield* Apple.BetaGroup("External", {
      appId: app.id,
      name: "External testers",
      feedbackEnabled: true,
    });
    return { groupId: group.id };
  }),
);
```

Preview the changes without writing to Apple:

```sh
pnpm exec alchemy plan --stage dev
```

For a new group, expect a proposed creation for `External`. The app itself should not appear as a managed resource. If the group already exists, see [Adoption and retention](#adoption-and-retention).

**The stage selects Alchemy state, not an Apple sandbox.** Deploy only after confirming the app and proposed changes. This command can modify the real TestFlight group:

```sh
pnpm exec alchemy deploy --stage dev
```

## Common workflows

Use the imports and stack configuration from the [quick start](#quick-start). Each resource example shows the `Effect.gen` program to pass to `Alchemy.Stack`. The examples use separate stacks unless noted otherwise.

### Bundle IDs and capabilities

Use the reverse-DNS identifier when you register the app. Pass the resulting Apple resource ID to the capability. The stack can then resolve the bundle before it enables push notifications.

```ts
Effect.gen(function* () {
  const bundle = yield* Apple.BundleId("AppBundle", {
    identifier: "com.example.app",
    name: "Example",
    platform: "IOS",
  });
  yield* Apple.BundleIdCapability("Push", {
    bundleId: bundle.id,
    capabilityType: "PUSH_NOTIFICATIONS",
  });
});
```

### TestFlight groups and testers

The [quick start](#quick-start) manages a group without changing its membership. To add one existing tester to an existing group, look up the group by app and name. Replace `testerId` with the tester's Apple resource ID, not their email address.

```ts
Effect.gen(function* () {
  const app = Apple.App.lookup({ bundleId: "dev.example.app" });
  const group = Apple.BetaGroup.lookup({ appId: app.id, name: "External testers" });
  yield* Apple.BetaGroupBetaTester("ExternalTester", {
    betaGroupId: group.id,
    betaTesterId: testerId,
  });
});
```

The stack manages this membership only. It does not take ownership of the app, the group or the tester.

### Subscriptions and relationships

```ts
Effect.gen(function* () {
  const app = Apple.App.lookup({ bundleId: "com.example.app" });
  const group = yield* Apple.SubscriptionGroup("Premium", {
    appId: app.id,
    referenceName: "Premium",
  });

  yield* Apple.Subscription("Monthly", {
    groupId: group.id,
    productId: "com.example.premium.monthly",
    name: "Monthly",
  });
});
```

A to-one relationship such as `AppStoreVersionBuild` manages the selected build for a version. The provider does not submit or release that version.

### App Store metadata

Use `AppInfoLocalization` for the app's name and subtitle in one locale. The parent is an app information record, not the app itself. To find the available records, call `apps_appInfos_getToManyRelated` with the app's ID using the [public API client](#public-api-client). Set `appInfoId` to the ID of the record you intend to edit.

```ts
Effect.gen(function* () {
  yield* Apple.AppInfoLocalization("EnglishListing", {
    appInfoId,
    locale: "en-US",
    name: "Example",
    subtitle: "Plan your week",
  });
});
```

If that locale already exists, [review adoption](#adoption-and-retention) before deploying. For a version-specific description or release notes, use `AppStoreVersionLocalization` instead.

### Screenshots, previews and other media

`AppScreenshotSet` and `AppPreviewSet` support lookup by Apple ID or by localization and display type. To create a set in a stack, specify the localization's resource type and ID. Here, `localization` is an `AppStoreVersionLocalization`, not an `AppInfoLocalization`:

```ts
Effect.gen(function* () {
  const screenshots = yield* Apple.AppScreenshotSet("EnglishScreenshots", {
    parentType: "appStoreVersionLocalizations",
    parentId: localization.id,
    screenshotDisplayType: "APP_IPHONE_67",
  });
});
```

The other supported parents are `appCustomProductPageLocalizations` and `appStoreVersionExperimentTreatmentLocalizations`. Use `previewType` instead of `screenshotDisplayType` for previews. Existing sets require adoption. Removal retains the set and its contents.

Upload a file **outside the stack** with the resolved Apple set ID (`setId`). Each run reserves a new asset. This example assumes `client` is an authenticated `AppleClient`:

```ts
const receipt = await Effect.runPromise(
  Apple.uploadAsset("appScreenshots", {
    file: "./screenshots/home.png",
    appScreenshotSetId: setId,
  }).pipe(Effect.provideService(Apple.AppleApi, client)),
);

const status = await Effect.runPromise(
  Apple.assetStatus("appScreenshots", receipt.id).pipe(
    Effect.provideService(Apple.AppleApi, client),
  ),
);
```

For video, use `appPreviews` with `appPreviewSetId`. See [AssetInputs](src/generated/Assets.ts) for all 22 file families. Build and background asset uploads use different checksum protocols and are not included.

The uploader sends the file name and size to Apple, validates all byte ranges, streams the file and commits the reservation. It only sends bytes to HTTPS `store-<digits>.blobstore.apple.com` hosts with supported upload headers. It never forwards the API token to storage. Other hosts or headers stop the transfer. Apple may still be processing a committed asset. Check `state` and `videoState` before publishing. If a transfer fails, inspect the reservation before retrying. The provider does not delete or replay it automatically.

## Resource coverage

- `App.lookup({ bundleId })` references an existing app without taking ownership. Adopt an app to manage its metadata. The public API cannot create or delete apps.
- `BundleId` registers a bundle identifier. Only the name can change in place.
- `BundleIdCapability` manages one capability and its settings on a bundle ID.
- `BetaGroup` manages a TestFlight group, not its membership or builds.

Resource outputs and lookups expose Apple attributes directly. For example, use `bundle.id`, `bundle.identifier` and `bundle.platform`. The public client and `Apple.query` return the original JSON:API documents.

The public provider registers 95 native resources. The four above and the two media set resources have handwritten providers. The [generated exports](src/generated/index.ts) include 43 more resources that support creation, 34 that manage existing records only, and 12 relationships. Another 107 exports support read-only lookup. For example, `Device` can rename an enrolled device, but enrollment is an explicit action. `Webhook` can manage the URL, events, name and enabled flag without putting a signing secret in state.

### Read-only records and explicit actions

[Read-only exports](src/generated/Lookups.ts) such as `Apple.Certificate.lookup({ id })` resolve to Alchemy outputs. They have no create or delete lifecycle. `Apple.query` accepts any public GET operation and returns the response as an Alchemy output. For example:

```ts
const territories = Apple.query("territories_getCollection", {});
```

Use `Apple.action` outside the stack for a single explicit mutation. It returns an Effect that requires `AppleApi`. For example, this prepares a webhook ping but does not send it:

```ts
const ping = Apple.action("webhookPings_createInstance", {
  body: {
    data: {
      type: "webhookPings",
      relationships: { webhook: { data: { type: "webhooks", id: webhookId } } },
    },
  },
}).pipe(Effect.provideService(Apple.AppleApi, client));
```

Run the Effect only when you intend to send the request. The provider does not schedule submissions, revocations, bulk replacements or upload finalization during drift checks. The action interface covers individual API calls. For file transfers, use `uploadAsset` instead.

## Adoption and retention

- **Look up** a resource to use its ID without managing it. `Apple.App.lookup` does not take ownership of the app.
- **Adopt** an existing resource to manage its settings. Preview with `pnpm exec alchemy plan --stage dev --adopt`. Review every match and any proposed updates before running `pnpm exec alchemy deploy --stage dev --adopt`. The flag applies to the stack, not just one group.
- **Retain** is the default removal policy. Removing a resource from the stack leaves the Apple record in place. The public API cannot create or delete apps.

The example stores state locally. Keep that state between runs. If you change machines or stages, check the plan before adopting anything.

## Web provider

**Experimental.** The `/web` entry point uses unofficial App Store Connect endpoints. Apple can change them without notice. The web provider does not use a JWT, and the public provider never falls back to a browser session.

### Verify sign-in without changing an app

Use a local macOS or Linux terminal with Chrome or Chromium installed. In a project with the package installed, run:

```sh
pnpm exec apple-web login
```

From a repository checkout, run `pnpm run build` first and replace `pnpm exec apple-web` with `node dist/web/cli.js`. If the browser is not found, set `APPLE_WEB_BROWSER` to its absolute executable path.

1. Sign in on Apple's page in the new browser window. Complete two-factor authentication there. Do not enter your password or verification code in the terminal.
2. Select the intended provider. Keep one App Store Connect tab open. Press Enter in the terminal.
3. Check the email and numeric provider ID. This is not your Developer Program team ID. Type the displayed ID to confirm it.
4. Enter the bundle ID of an existing app. Look for `Verified read access to the selected app.` No app is created during this check.
5. To use the session, keep the terminal and browser open. Run the printed `export APPLE_WEB_SOCKET=…` command in a second terminal on the same machine.

By default, the CLI uses a temporary browser profile and a Unix socket in a private directory. It does not import cookies from your usual browser. Other processes running as your user can access this session. Use a trusted machine. Press Ctrl+C in the login terminal to stop the session and remove the temporary profile. If the session expires or the account changes, sign in again. Planning and deployment never prompt for credentials.

### Preview an existing Services ID with Alchemy

Copy [web-plan.ts](examples/web-plan.ts) to `examples/web-plan.ts` in a project with the [provider and Node.js runtime installed](#installation). Replace `com.example.signin` with an existing Services ID identifier, not a bundle ID or opaque Apple resource ID:

```sh
pnpm exec apple-web login --developer -- node examples/web-plan.ts com.example.signin
```

This runs Alchemy's planner directly with `Web.providers()`. It does not need the Alchemy CLI, an API key or an infrastructure checkout. The example uses a read-only session and in-memory state. Expect `SignIn (Web.ServiceId): adopted`. This is the proposed action, not an actual adoption. Nothing calls apply. A second run starts with empty state and should propose adoption again.

### Run a plan in one terminal

From a project that has the provider installed, put a trusted command after `--`:

```sh
pnpm exec apple-web login --developer --persist -- pnpm exec alchemy plan --stage prod
```

The CLI opens Chrome, checks your sign-in and asks you to confirm the provider and team. It runs the command with `APPLE_WEB_SOCKET`, `APPLE_ACCOUNT`, `APPLE_PROVIDER_ID` and `APPLE_TEAM_ID` set for that process. If the account, provider or team conflicts with your environment, the command does not start. Configure the public API key separately if the stack also uses `Apple.providers()`.

The command inherits your terminal and environment. Only run code you trust. Once it exits, the CLI closes the browser, removes the socket and returns the command's exit code. Without `--persist`, the same command uses a temporary profile.

### Reuse a local browser profile

`--persist` lets Chrome keep its own browsing data, including sign-in cookies, under `~/.alchemy-apple-web/profile`. Use it only on a trusted machine. Do not copy this directory to CI, share it, or use this browser window for unrelated browsing. The CLI never exports cookies. Apple can still require a fresh sign-in or two-factor authentication. Each login starts read-only unless you explicitly supply write flags again.

```sh
pnpm exec apple-web status
pnpm exec apple-web logout
```

`status` reports whether a saved profile exists or is locked. It does not check Apple. Use `check --developer` against a running login to verify access. Stop the login before running `logout`. Confirm `LOGOUT` to remove the saved browser data. This does not revoke sessions at Apple or affect your usual browser.

### Use the web provider

Use `Web.providers()` inside `apple-web login -- …` to load the confirmed session from the environment. Alternatively, register `Web.providers({ account, providerId })` with your stack. Use the email and numeric provider ID from the login window. For a read-only reference, use `Web.App.lookup({ bundleId })`. You can also read an app directly without an Alchemy stack:

```ts
import * as Web from "@luxass/alchemy-app-store-connect/web";
import { Effect } from "effect";

const client = Web.webClient({ account: "you@example.com", providerId: 12345 });
const app = await Effect.runPromise(client.findApp("com.example.app"));
```

Login is read-only by default. To allow app creation, start a new session with `apple-web login --allow-app-creation`. Register the bundle ID first. Use this program inside a stack with `Web.providers()` to create the app and its initial version and localization:

```ts
Effect.gen(function* () {
  const app = yield* Web.App("Example", {
    bundleId: "com.example.app",
    sku: "example-ios",
    name: "Example",
    primaryLocale: "en-US",
    platform: "IOS",
    versionString: "1.0",
  });
});
```

An existing app requires explicit adoption. The web resource retains the app and pins its Apple ID. It cannot rename, release or delete the app. Use the public provider for later metadata changes. If a create request fails, check App Store Connect before trying again.

### Apple Developer portal

After updating the package, restart any running login process so the CLI and client use the same socket protocol. For read-only access, run:

```sh
pnpm exec apple-web login --developer
```

Sign in to App Store Connect as above. When prompted, open `https://developer.apple.com/account/` in a **second tab of the same window**. Sign in there and leave both tabs open. Select the Developer Program team by its 10-character ID. This is separate from the numeric App Store Connect provider ID. Check both selections before you enable writes.

In another terminal, run the printed export command, then run `pnpm exec apple-web check --developer`. Enter the same email, provider ID and team ID. The command reports counts for each identifier and key list. A zero count means the request succeeded but returned no records. A failed read prints an error for that list and sets a nonzero exit code. The check never creates or changes a resource. To check only App Store Connect team API keys, omit `--developer`.

If portal requests fail, restart with `pnpm exec apple-web login --developer --debug`, export the new socket and rerun the check. The login terminal prints `[apple-web]` lines with the request category, HTTP status, response format and verification header presence. Share only those lines, not the prompts or socket path. Debug mode does not enable writes.

For an optional second check, use `pnpm exec apple-web check --developer --details`. If your team has Services IDs or bundle IDs, the CLI asks for one identifier of each kind. Enter a reverse-DNS identifier or press Enter to skip. The report shows counts for domains, return URLs and capability assignments. It does not print the URLs. The prompts themselves echo what you type, so omit them when sharing terminal output.

Pass `teamId` alongside `account` and `providerId` to `Web.providers()` or `Web.webClient()`. For example, to check access without printing resource names or key IDs:

```ts
const client = Web.webClient({ account, providerId, teamId });
for (const kind of ["appGroup", "serviceId", "iCloudContainer"] as const) {
  const records = await Effect.runPromise(client.listIdentifiers(kind));
  console.log(kind, records.length);
}
```

Use `Web.AppGroup`, `Web.ServiceId` and `Web.ICloudContainer` for registration. Each accepts `{ identifier, name }` and supports `.lookup({ identifier })`. The provider checks for existing records, requires adoption and retains records on removal. It does not rename them. The iCloud list includes hidden containers because they reserve their identifiers. Use the public `Apple.MerchantId` resource for merchant registration.

For bundle ID discovery, use `client.listBundleIds()` or `client.findBundleId('com.example.app')`. In a stack, `Web.BundleId.lookup({ identifier: 'com.example.app' })` reads from the selected Developer Program team. Supply `platform` if the identifier alone is ambiguous. Use the public `Apple.BundleId` for registration.

To inspect all links for one capability without changing it, use the bundle’s opaque Apple resource ID:

```ts
const links = await Effect.runPromise(
  client.listAssignments({
    bundleId: bundleResourceId,
    kind: "appGroup",
  }),
);
```

`client.inspectAssignments(bundleResourceId)` reads all three capabilities in one request. The detailed CLI check uses this read-only summary. If Apple omits a total or reports a placeholder, the summary labels counts as observed only. Do not treat those counts as a complete list.

Each link contains `bundleId`, `kind` and `targetId`. If Apple omits the paging totals, the client reports an incomplete list instead of returning a partial result.

To allow registration, add `--allow-identifier-creation` to `login --developer`. Registering an iCloud container can be permanent. To allow bundle ID links, add `--allow-assignments` separately. Neither flag allows app creation or key changes.

```ts
Effect.gen(function* () {
  const group = yield* Web.AppGroup("Shared", {
    identifier: "group.com.example.shared",
    name: "Shared",
  });
  yield* Web.BundleIdAssignment("SharedAccess", {
    bundleId: bundle.id,
    kind: "appGroup",
    targetId: group.id,
  });
});
```

`bundleId` and `targetId` are Apple resource IDs, not reverse-DNS identifiers. The supported assignment kinds are `appGroup`, `iCloudContainer` and `merchantId`. Enable the corresponding capability first. The provider reads existing links, checks for changes, adds one link and verifies the result. If Apple omits exact counts or returns incomplete settings, make the assignment in the Developer portal instead. Apple replaces the relationship list, so do not edit the same capability concurrently. Removal from the stack never detaches a link.

### Sign in with Apple domains

`Web.ServiceIdDomains` manages the full list of domains and return URLs on an existing Services ID. First enable Sign in with Apple and select the primary app in the Developer portal. This resource cannot enable the capability or change the primary app.

Inspect the current lists with a read-only session before you adopt them:

```ts
const client = Web.webClient({ account, providerId, teamId });
const service = await Effect.runPromise(client.findIdentifier("serviceId", "com.example.signin"));
if (!service) throw new Error("Services ID not found");
const current = await Effect.runPromise(client.getServiceIdDomains(service.id));
```

Use the opaque Apple resource IDs in the stack. Include **every domain and return URL you want to keep**. The first deployment requires adoption. Leave secrets out of URLs because Alchemy stores this configuration in state.

```ts
Effect.gen(function* () {
  yield* Web.ServiceIdDomains("SignIn", {
    serviceId: service.id,
    primaryBundleId: current.primaryBundleId,
    domains: ["login.example.com"],
    returnUrls: ["https://login.example.com/apple/callback"],
  });
});
```

Use nonempty lists. Each return URL must use HTTPS and match a listed host exactly. The provider rejects credentials and fragments in URLs. To allow changes, start `apple-web login --developer --allow-service-id-domains` and confirm `REPLACE` in the terminal. The other write flags do not authorize domain changes.

Apple replaces the capability configuration. The provider checks its revision before writing and verifies the result. Do not edit the same Services ID concurrently. If verification fails, inspect the portal before retrying. Removing the resource from the stack retains the configuration.

### Key metadata and interactive commands

`Web.ApiKey.lookup({ id })`, `Web.ApnsKey.lookup({ id })` and `Web.SignInKey.lookup({ id })` return metadata only. For lists, use `client.listKeys('apiKey')`, `client.listKeys('apnsKey')` or `client.listKeys('signInKey')`. Only the last two require a Developer Program team. The CLI never serves key mutations over the socket.

- `apple-web create-apns-key` creates a team-wide key for sandbox and production.
- `apple-web create-sign-in-key` requires the primary app’s opaque bundle resource ID.
- `apple-web revoke-apns-key` and `apple-web revoke-sign-in-key` refuse keys shared with another service.

These commands require a separate login and confirmation. Download new keys directly from the Developer portal. If a write cannot be confirmed, inspect the portal before retrying.

`apple-web create-team-key` and `apple-web revoke-team-key` each open a separate sign-in window and require terminal confirmation. Neither command runs during a deployment. Creation grants the selected role access to **all apps**. Download the private key directly from Apple. The CLI does not download it or put it in Alchemy state. Revocation is permanent.

## Public API client

Use the client without an Alchemy stack, or pass an existing `AppleClient` to `Apple.providers(client)`. In this example, `privateKeyPem` is the content of the `.p8` file, not its path. Supply the `issuerId` and `keyId` from your team key.

```ts
import { AppleClient } from "@luxass/alchemy-app-store-connect/client";
import { Effect, Redacted } from "effect";

const client = new AppleClient({
  type: "team",
  issuerId,
  keyId,
  privateKey: Redacted.make(privateKeyPem),
});

const apps = await Effect.runPromise(
  client.call("apps_getCollection", {
    query: { "filter[bundleId]": ["com.example.app"] },
  }),
);
```

For an individual API key, set `type` to `individual` and omit `issuerId`.

`call` takes an Apple operation ID and its `path`, `query`, and `body` inputs. It returns the full response document. Use `pages` with the same arguments to stream paginated documents, including their related records. HTTP failures, including 404, produce an `AppleHttpError` with `status` and `errors`.

For operations that offer both JSON and CSV, pass `'text/csv'` as the third argument to `call` to request CSV instead of JSON. The client returns CSV as a string and gzip downloads as `Uint8Array`.

## Troubleshooting

- **Missing `@effect/platform-node`:** Install the compatible runtime in the same project as `alchemy`, then use `pnpm exec alchemy`.
- **Authentication fails:** Check the key type, key ID and multiline PEM contents. For a team key, use its issuer ID, not the Developer Program team ID.
- **App not found:** Check the bundle identifier and the key's app access. `dev.example.app` is an example, not an Apple resource ID.
- **Web session unavailable:** Keep the login terminal and browser open. [Verify the session](#verify-sign-in-without-changing-an-app) before retrying.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for local checks, API generation and release instructions.

## License

[MIT](LICENSE). Apple's specification and services remain subject to Apple's terms.
