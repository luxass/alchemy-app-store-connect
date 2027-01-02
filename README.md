# @luxass/alchemy-app-store-connect

**Beta.** Use Node.js 24 or later and ESM. The first beta targets Alchemy v2 and Effect 4.2. Apple Account sign-in and the private Apple endpoints are experimental.

```sh
pnpm add @luxass/alchemy-app-store-connect@next alchemy@2.0.0-beta.88 effect@4.2.1
```

The Alchemy CLI also requires a compatible platform runtime. The standalone web preview below runs the planner directly from the repository checkout.

Public API resources use a signed token. Only [Apple Account resources](#apple-account-resources) need an interactive sign-in or a saved session.

## Alchemy provider

Register `Apple.providers()` in your [Alchemy stack](examples/alchemy.run.ts). For public API resources, set `APP_STORE_CONNECT_KEY_ID` and `APP_STORE_CONNECT_PRIVATE_KEY` (the PEM contents). For a team key, also set `APP_STORE_CONNECT_ISSUER_ID`. For an individual key, set `APP_STORE_CONNECT_KEY_TYPE=individual` instead. You can also pass credentials or an existing `AppleClient` to `Apple.providers`.

- `App.lookup({ bundleId })` references an existing app without taking ownership. Adopt an app to manage its metadata. The public API cannot create or delete apps.
- `BundleId` registers a bundle identifier. Only the name can change in place.
- `BundleIdCapability` manages one capability and its settings on a bundle ID.
- `BetaGroup` manages a TestFlight group, not its membership or builds.

All resources default to retention. Existing matches require explicit adoption before the provider can change them. Lookup never transfers ownership.

Resource outputs and lookups expose Apple attributes directly. For example, use `bundle.id`, `bundle.identifier` and `bundle.platform`. The public client and `Apple.query` return the original JSON:API documents.

## Resource coverage

The public provider registers 95 native resources. The four above and the two media set resources have handwritten providers. The [generated exports](src/generated/index.ts) include 43 more resources that support creation, 34 that manage existing records only, and 12 relationships. Another 107 exports support read-only lookup. For example, `Device` can rename an enrolled device, but enrollment is an explicit action. `Webhook` can manage the URL, events, name and enabled flag without putting a signing secret in state.

```ts
const app = Apple.App.lookup({ bundleId: "com.example.app" });
const group =
  yield *
  Apple.SubscriptionGroup("Premium", {
    appId: app.id,
    referenceName: "Premium",
  });

yield *
  Apple.Subscription("Monthly", {
    groupId: group.id,
    productId: "com.example.premium.monthly",
    name: "Monthly",
  });
```

A membership such as `BetaGroupBetaTester` manages one pair of IDs, not the entire tester list. A to-one relationship such as `AppStoreVersionBuild` manages the selected build for a version. The provider does not submit or release that version.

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

### Screenshots, previews and other media

`AppScreenshotSet` and `AppPreviewSet` support lookup by Apple ID or by localization and display type. To create a set in a stack, specify the localization's resource type and ID:

```ts
const screenshots =
  yield *
  Apple.AppScreenshotSet("EnglishScreenshots", {
    parentType: "appStoreVersionLocalizations",
    parentId: localization.id,
    screenshotDisplayType: "APP_IPHONE_67",
  });
```

The other supported parents are `appCustomProductPageLocalizations` and `appStoreVersionExperimentTreatmentLocalizations`. Use `previewType` instead of `screenshotDisplayType` for previews. Existing sets require adoption. Removal retains the set and its contents.

Upload a file **outside the stack** with the resolved Apple set ID. Each run reserves a new asset. This example assumes `client` is an authenticated `AppleClient`:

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

## Public client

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

## Apple Account resources

`Apple.providers()` registers both the public and private resources. The provider does not open Chrome or start a socket for native sign-in. It asks for public API credentials only when you use a public API resource. You can create your first team API key without an existing key.

For private operations on macOS or Linux, set `APPLE_ACCOUNT` to your Apple Account email and `APPLE_PROVIDER_ID` to the numeric App Store Connect provider ID. For Developer Portal resources, also set `APPLE_TEAM_ID` to the ten-character team ID. Alternatively, configure the `AppStoreConnect` connection in your Alchemy profile. Keep passwords and verification codes out of your stack.

On the first private request, Alchemy prompts for your password and, if required, a trusted-device code. The provider checks the account and provider before reusing a session. It stores session cookies, not the password or verification code, in `~/.alchemy-apple-native` for reuse for up to 24 hours. The files are owner-only (0600), **not encrypted**. Treat them as credentials. With the account and provider environment variables set, run `apple-web native-logout` to remove that local session. This does not sign out other devices.

### Create a signing key

In the stack body, pass the opaque resource ID of the primary bundle configured for Sign in with Apple:

```ts
const signIn =
  yield *
  Apple.SignInKey("SignIn", {
    name: "My App Sign In",
    bundleId: bundle.id,
    privateKey: Apple.PrivateKey.file({ directory: "~/.apple/keys" }),
  });

return { keyId: signIn.id };
```

Review the creation prompt before you confirm. Use a private directory outside Git. The provider creates missing directories with mode 0700. It never overwrites an existing file.

| Resource                           | Who generates the key pair? | Local file        |
| ---------------------------------- | --------------------------- | ----------------- |
| `Apple.SignInKey`, `Apple.ApnsKey` | Apple Developer Portal      | `AuthKey_<ID>.p8` |
| `Apple.TeamApiKey`                 | App Store Connect           | `AuthKey_<ID>.p8` |
| `Apple.IndividualApiKey`           | Your machine                | `ApiKey_<ID>.p8`  |

For Apple-generated keys, the provider checks the new ID and access settings, then downloads the private key once. For individual keys, it saves the private key before registering the public key. Back up the file securely. Alchemy tracks the ID and local path, never the private bytes. Plans and adoption do not download keys. If a managed file goes missing, restore it from backup. The provider does not silently replace the key. If creation or download fails, inspect Apple and any private `.pending` file before retrying.

Use `Apple.AppRegistration` to create an app and `Apple.App` to manage public metadata. To allow private writes other than key creation, pass an explicit account, for example `Apple.providers({ login: { account: "dev@example.com", providerId: 12345, teamId: "ABCDE12345", permissions: { createApps: true } } })`. Other permissions are `createIdentifiers`, `addAssignments` and `replaceDomains`. Domain replacement also requires confirmation. Deployment cannot accept agreements, revoke keys or delete Website Push IDs.

## Browser fallback and standalone commands

If Apple requires SMS or another unsupported challenge, use the browser flow below. With no explicit native account, `Apple.providers()` uses an existing `APPLE_WEB_SOCKET` when set. Browser sessions prompt for the private directory in the login terminal instead of accepting a destination from the stack. Omit `privateKey` in this mode.

The `/web` entry point uses unofficial App Store Connect endpoints. Apple can change them without notice. The web provider does not use a JWT, and the public provider never falls back to a browser session.

### Verify sign-in without changing an app

Use a local macOS or Linux terminal with Chrome or Chromium installed. From a checkout, run:

```sh
pnpm run build
node dist/web/cli.js login
```

If the package is installed in another project, use `pnpm exec apple-web login` there. If the browser is not found, set `APPLE_WEB_BROWSER` to its absolute executable path.

1. Sign in on Apple's page in the new browser window. Complete two-factor authentication there. Do not enter your password or verification code in the terminal.
2. Select the intended provider. Keep one App Store Connect tab open. Press Enter in the terminal.
3. Check the email and numeric provider ID. This is not your Developer Program team ID. Type the displayed ID to confirm it.
4. Enter the bundle ID of an existing app. Look for `Verified read access to the selected app.` No app is created during this check.
5. To use the session, keep the terminal and browser open. Run the printed `export APPLE_WEB_SOCKET=…` command in a second terminal on the same machine.

By default, the CLI uses a temporary browser profile and a Unix socket in a private directory. It does not import cookies from your usual browser. Other processes running as your user can access this session. Use a trusted machine. Press Ctrl+C in the login terminal to stop the session and remove the temporary profile. If the session expires or the account changes, sign in again. Planning and deployment never prompt for credentials.

### Preview an existing Services ID with Alchemy

From the provider checkout, use an existing Services ID identifier (not the bundle ID or opaque Apple ID):

```sh
pnpm run build
node dist/web/cli.js login --developer --persist -- node examples/web-plan.ts com.example.signin
```

This runs Alchemy's planner directly with `Web.providers()`. It does not need the Alchemy CLI, an API key or an infrastructure checkout. The example uses a read-only session and in-memory state. Expect `SignIn (Web.ServiceId): adopted`. This is the proposed action, not an actual adoption. Nothing calls apply. A second run starts with empty state and should propose adoption again.

### Run a plan in one terminal

From a project that has the provider installed, put a trusted command after `--`:

```sh
pnpm exec apple-web login --developer --persist -- pnpm exec alchemy plan --stage prod
```

The CLI opens Chrome, checks your sign-in and asks you to confirm the provider and team. It runs the command with `APPLE_WEB_SOCKET`, `APPLE_ACCOUNT`, `APPLE_PROVIDER_ID` and `APPLE_TEAM_ID` set for that process. If the account, provider or team conflicts with your environment, the command does not start. Configure the public API key separately if the stack also uses `Apple.providers()`.

The command inherits your terminal and environment. Only run code you trust. Once it exits, the CLI closes the browser, removes the socket and returns the command's exit code. Without `--persist`, the same command uses a temporary profile.

### Agreements

Alchemy can inspect agreements. It cannot accept them. Each acceptance command opens a new browser session, asks for explicit IDs and requires typed confirmation. Review the terms in Apple’s UI first. If verification fails, check the current status before retrying. The command does not retry acceptance.

| Agreement                  | Alchemy lookup                    | Web client                        | Interactive status              |
| -------------------------- | --------------------------------- | --------------------------------- | ------------------------------- |
| Developer Program          | `Web.Agreements.lookup()`         | `client.getAgreementsStatus()`    | `apple-web agreements-status`   |
| App Store Connect Business | `Web.BusinessAgreements.lookup()` | `client.listBusinessAgreements()` | `apple-web business-agreements` |

**Developer Program.** For the lookup, use `login --developer` and the confirmed team. Status combines App Store Connect alerts, agreement history and outstanding notifications. An alert alone does not identify a pending agreement. Use `apple-web download-agreement` to save one available PDF to a new file without overwriting an existing file. Signed download URLs stay out of the results. Only the Account Holder should run `apple-web accept-agreements`. Enter one or more pending IDs separated by spaces. The command checks the selected agreements again before submitting and verifies the updated history.

**Business.** Use an App Store Connect login. An active contract can have a pending update. To accept an eligible replacement, run `apple-web accept-business-agreement` and supply `availableNewContractConfigId`, not the current `configId`. Confirmation means **you agree to both the terms and Family Sharing**. The command checks the provider, legal entity, locale and consent fields and verifies the active configuration afterward. Start new contracts in [App Store Connect Business](https://appstoreconnect.apple.com/business).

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

Login is read-only by default. To allow app creation, start a new session with `apple-web login --allow-app-creation`. Register the bundle ID first. This example creates the app and its initial version and localization in a stack:

```ts
const app =
  yield *
  Web.App("Example", {
    bundleId: "com.example.app",
    sku: "example-ios",
    name: "Example",
    primaryLocale: "en-US",
    platform: "IOS",
    versionString: "1.0",
  });
```

An existing app requires explicit adoption. The web resource pins the Apple ID and retains the app by default. It cannot rename or release the app. Use the public provider for later metadata changes. If a create request fails, check App Store Connect before trying again.

#### Remove an app or Developer key

Use native Apple login. Set `login.permissions.removeApps` for apps or `login.permissions.revokeDeveloperKeys` for Developer keys. Apply `.pipe(Alchemy.RemovalPolicy.destroy())` only to the resources you intend to remove. Run a deployment to save the policy **before** running `alchemy destroy`. Without that deployment, Alchemy forgets retained resources without calling their delete hooks. Removing a declaration from a later deployment can also trigger deletion.

- **App:** Type `REMOVE <app ID>` to confirm. Removal releases the name and prevents SKU reuse. If you uploaded a build, you cannot reuse the bundle ID. The provider checks ownership, review states, marketplace status and sales availability. It does not withdraw submissions or change availability. Apple can still refuse removal. See [Apple’s requirements](https://developer.apple.com/help/app-store-connect/create-an-app-record/remove-an-app/). Remove adopted or older untracked apps manually.
- **APNs or Sign in with Apple key:** Type `REVOKE <key ID>` to revoke the managed key permanently and remove its local file after verification. If the key is already absent, type `UNLINK <key ID>` to delete the remaining file. Check the path first. Adopted keys and App Store Connect API keys do not support this operation.

These operations require interactive confirmation even with `--yes`. The browser socket cannot issue them. Alchemy can delete independent resources concurrently. If a step fails, inspect Apple and local state before retrying. Do not assume earlier deletions rolled back.

### App transfer status

Use `Web.AppTransfer.lookup({ appId: app.id })` in a stack or `client.getAppTransferStatus(appId)` with a web client. Supply the numeric App Store Connect app ID as a string, not a bundle identifier. For a one-off check, run `apple-web app-transfer-status` and sign in. No Developer portal team is required.

The result distinguishes `presence: "present"` (with `requestId` and optional `state`), `"none"` (Apple returned a null reference) and `"unknown"` (Apple omitted the link). This does not establish eligibility or list incoming transfers. Initiate, accept, cancel or decline transfers in App Store Connect.

### Apple Developer portal

After updating the package, restart any running login process so the CLI and client use the same socket protocol. For read-only access, run:

```sh
node dist/web/cli.js login --developer
```

Sign in to App Store Connect as above. When prompted, open `https://developer.apple.com/account/` in a **second tab of the same window**. Sign in there and leave both tabs open. Select the Developer Program team by its 10-character ID. This is separate from the numeric App Store Connect provider ID. Check both selections before you enable writes.

In another terminal, run the printed export command, then run `node dist/web/cli.js check --developer`. Enter the same email, provider ID and team ID. The command reports counts for each identifier and key list. A zero count means the request succeeded but returned no records. A failed read prints an error for that list and sets a nonzero exit code. The check never creates or changes a resource. To check only App Store Connect team API keys, omit `--developer`.

If portal requests fail, restart with `node dist/web/cli.js login --developer --debug`, export the new socket and rerun the check. The login terminal prints `[apple-web]` lines with the request category, HTTP status, response format and verification header presence. Share only those lines, not the prompts or socket path. Debug mode does not enable writes.

For an optional second check, use `node dist/web/cli.js check --developer --details`. If your team has Services IDs or bundle IDs, the CLI asks for one identifier of each kind. Enter a reverse-DNS identifier or press Enter to skip. The report shows counts for domains, return URLs and capability assignments. It does not print the URLs. The prompts themselves echo what you type, so omit them when sharing terminal output.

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
const group =
  yield *
  Web.AppGroup("Shared", {
    identifier: "group.com.example.shared",
    name: "Shared",
  });
yield *
  Web.BundleIdAssignment("SharedAccess", {
    bundleId: bundle.id,
    kind: "appGroup",
    targetId: group.id,
  });
```

`bundleId` and `targetId` are Apple resource IDs, not reverse-DNS identifiers. The supported assignment kinds are `appGroup`, `iCloudContainer` and `merchantId`. Enable the corresponding capability first. The provider reads existing links, checks for changes, adds one link and verifies the result. If Apple omits exact counts or returns incomplete settings, make the assignment in the Developer portal instead. Apple replaces the relationship list, so do not edit the same capability concurrently. Removal from the stack never detaches a link.

### Website Push IDs

Declare `Web.WebsitePushId("Site", { identifier: "web.example.com", name: "Example Website" })` in a stack with `Web.providers()`. Use `apple-web login --developer` for a plan and add `--allow-identifier-creation` to permit registration. The provider retains the ID when you remove the resource. It does not rename IDs or change capabilities.

Use `Web.WebsitePushId.lookup({ identifier: "web.example.com" })` for an existing registration. The web client exposes `listWebsitePushIds()` and `getWebsitePushId(id)`. The latter requires Apple's opaque resource ID, not the `web.` identifier. Lookup refuses incomplete lists and matches without an opaque ID.

For permanent deletion, use `apple-web delete-website-push-id`. Confirm the team and type the requested phrase with the resource ID. Deletion is never available to a deployment. If verification fails, inspect the Developer portal before retrying.

### Sign in with Apple domains

`Web.ServiceIdDomains` manages the full list of domains and return URLs on an existing Services ID. First enable Sign in with Apple and select the primary app in the Developer portal. This resource cannot enable the capability or change the primary app.

Inspect the current lists with a read-only session before you adopt them:

```ts
const service = await Effect.runPromise(client.findIdentifier("serviceId", "com.example.signin"));
if (!service) throw new Error("Services ID not found");
const current = await Effect.runPromise(client.getServiceIdDomains(service.id));
```

Use the opaque Apple resource IDs in the stack. Include **every domain and return URL you want to keep**. The first deployment requires adoption. Leave secrets out of URLs because Alchemy stores this configuration in state.

```ts
yield *
  Web.ServiceIdDomains("SignIn", {
    serviceId: service.id,
    primaryBundleId: current.primaryBundleId,
    domains: ["login.example.com"],
    returnUrls: ["https://login.example.com/apple/callback"],
  });
```

Use nonempty lists. Each return URL must use HTTPS and match a listed host exactly. The provider rejects credentials and fragments in URLs. To allow changes, start `apple-web login --developer --allow-service-id-domains` and confirm `REPLACE` in the terminal. The other write flags do not authorize domain changes.

Apple replaces the capability configuration. The provider checks its revision before writing and verifies the result. Do not edit the same Services ID concurrently. If verification fails, inspect the portal before retrying. Removing the resource from the stack retains the configuration.

### Signing keys with browser login

Use `Web.Key` to declare a signing key. Alchemy tracks its ID, kind, provider and, for Developer portal keys, team. A plan, lookup or adoption reads metadata only. The private key never enters the stack, its outputs or the session socket.

```ts
import * as Web from "@luxass/alchemy-app-store-connect/web";
import * as Alchemy from "alchemy";
import { Effect } from "effect";

export default Alchemy.Stack(
  "AppleKeys",
  { providers: Web.providers(), state: Alchemy.localState() },
  Effect.gen(function* () {
    const push = yield* Web.Key("Push", { kind: "apnsKey", name: "Example Push" });
    return { keyId: push.id };
  }),
);
```

| Kind               | Other inputs                       | Access                                              |
| ------------------ | ---------------------------------- | --------------------------------------------------- |
| `apnsKey`          | `name`                             | Team-wide APNs, sandbox and production              |
| `apnsKey`          | `name`, `bundleIds`, `environment` | Only the listed apps in `sandbox` or `production`   |
| `signInKey`        | `name`, `bundleId`                 | One primary app. Use its opaque bundle resource ID. |
| `apiKey`           | `name`, `role`                     | Team API key with the selected role on **all apps** |
| `individualApiKey` | `userId`                           | Your own App Store Connect user UUID                |

For a topic-specific APNs key, use `yield* Web.Key("Push", sandboxPush)` with these inputs:

```ts
const sandboxPush = {
  kind: "apnsKey",
  name: "Example Sandbox Push",
  bundleIds: ["ABC123DE45", "FGH678IJ90"],
  environment: "sandbox",
} as const;
```

Use one or more opaque bundle resource IDs, not identifiers such as `com.example.app`. Supply both `bundleIds` and `environment`. Omit both only for team-wide access. For adoption and creation, the portal scope, environment and exact set of bundle IDs must match. Order and duplicate IDs do not affect this comparison. If verification fails after creation, the login process does not download the private key.

Start with a read-only plan. Use a unique name. For an existing match, review the scope and use explicit adoption. Adoption does not prove that you have the private file.

For creation, use **two terminals**. In the first, prepare a private directory outside the repository and open a fresh login. Omit `--developer` for API keys if you do not need the Developer portal.

```sh
mkdir -m 700 "$HOME/AppleKeys"
pnpm exec apple-web login --developer --allow-key-creation
```

In the second terminal, run the printed socket export. Set `APPLE_ACCOUNT`, `APPLE_PROVIDER_ID` and, for Developer portal keys, `APPLE_TEAM_ID` to the confirmed values. Run `pnpm exec alchemy deploy --stage dev` with the same stage and state as your plan. For each creation, enter the absolute directory path in the first terminal, check the permissions shown and type `CREATE`. Key creation cannot be combined with saved profiles, child commands or other write flags.

Apple allows one download for team, APNs and Sign in with Apple keys. The login process saves `AuthKey_<ID>.p8`. Individual keys are generated locally and saved as `ApiKey_<ID>.p8` before registering the public key. Files use mode `0600` and existing files are never overwritten. Back up the file securely. If a request fails, inspect the directory and Apple's key list before retrying. Apple may already have created the key. If the directory contains a `.p8.pending` file, keep it private for recovery. It may contain an incomplete or invalid response. Do not use it as a verified key.

Changing a key's scope or replacing a missing key requires manual review. Removing it from the stack retains it by default. Revoke a key only after migrating its consumers. See [Remove an app or Developer key](#remove-an-app-or-developer-key) for explicit removal.

#### Key metadata and interactive commands

In `apple-web create-apns-key`, choose `team` for all apps in both environments. For a topic-specific key, choose `topic`, enter comma-separated bundle resource IDs, then select `sandbox` or `production`. Review the access shown before you type `CREATE`.

`Web.ApiKey.lookup({ id })`, `Web.ApnsKey.lookup({ id })` and `Web.SignInKey.lookup({ id })` return metadata only. For lists, use `client.listKeys("apiKey")`, `client.listKeys("apnsKey")` or `client.listKeys("signInKey")`. Use `Web.Key.lookup({ kind: "individualApiKey", userId })` for your individual key.

Each command opens a separate login and requires confirmation. Creation includes saving the private file. Only use a download command if Apple still offers the file. The session socket never offers standalone downloads or revocation.

| Key                | Create                            | Download once                    | Revoke permanently                |
| ------------------ | --------------------------------- | -------------------------------- | --------------------------------- |
| Team               | `apple-web create-team-key`       | `apple-web download-team-key`    | `apple-web revoke-team-key`       |
| Individual         | `apple-web create-individual-key` | Not available                    | `apple-web revoke-individual-key` |
| APNs               | `apple-web create-apns-key`       | `apple-web download-apns-key`    | `apple-web revoke-apns-key`       |
| Sign in with Apple | `apple-web create-sign-in-key`    | `apple-web download-sign-in-key` | `apple-web revoke-sign-in-key`    |

## Release checks

Use the pinned pnpm version. Run these commands from a clean checkout before publishing:

```sh
pnpm install --frozen-lockfile
pnpm run check
pnpm test
pnpm pack
```

Inspect the tarball before publishing. It should contain the manifest, README, MIT license, compiled JavaScript and type declarations, including the `apple-web` executable. Do not include an Apple specification archive, session, local state or credentials. The shared release workflow stages prereleases under `next`, not `latest`.

Run the manual `Release` workflow from `main` only after CI passes. The shared workflow requires a public repository, an npm trusted publisher for `release.yaml`, and the `npm-registry` and `release-approval` environments. Check the staged version and provenance before approving publication. The workflow verifies the published package before creating a tag and GitHub release.

The MIT license covers this project's code. Apple's specification and services remain subject to Apple's terms.

## Update the API

The generated files in `src/generated/` are part of the package source. You do not need the specification to build the package.

Run `pnpm generate` to download [Apple's OpenAPI archive](https://developer.apple.com/sample-code/app-store-connect/app-store-connect-openapi-specification.zip) with Node.js, extract the JSON with `unzip` and verify its SHA-256 checksum before generating the client. To work offline, pass a local file: `pnpm generate ./openapi.oas.json`. The same checksum applies.

When Apple changes the specification:

1. Run `pnpm generate:update`. It replaces the ignored `openapi.oas.json` and prints the version and checksum without changing the pin or the generated client.
2. Review the schema changes and the response corrections in `scripts/codegen/generate.ts`. Update the pinned checksum there only after reviewing the file.
3. Run `pnpm generate ./openapi.oas.json`, then `pnpm typecheck`, `pnpm build` and `pnpm test`.
4. Review the generated diff for changes to operation IDs, required inputs, and response types. Run `APPLE_OPENAPI_FILE=openapi.oas.json pnpm test` to compare the route table with the extracted specification.

`scripts/codegen/instances.ts` defines the reviewed discovery keys and editable fields. `scripts/codegen/relationships.ts` selects relationships with a reliable read operation. `scripts/codegen/resources.ts` checks operation categories and generates the exports and provider registration. A new endpoint does not automatically grant the provider permission to reconcile it.
