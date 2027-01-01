# Web provider

The `/web` entry point uses unofficial App Store Connect endpoints. Apple can change them without notice. The web provider does not use a JWT, and the public provider never falls back to a browser session.

## Verify sign-in without changing an app

Use a local macOS or Linux terminal with Chrome or Chromium installed. From a checkout with dependencies installed, run:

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

## Preview an existing Services ID with Alchemy

Copy [web-plan.ts](../examples/web-plan.ts) to `examples/web-plan.ts` in a project with the [provider and Node.js runtime installed](../README.md#installation). Replace `com.example.signin` with an existing Services ID identifier, not a bundle ID or opaque Apple resource ID:

```sh
pnpm exec apple-web login --developer -- node examples/web-plan.ts com.example.signin
```

This runs Alchemy's planner directly with `Web.providers()`. It does not need the Alchemy CLI, an API key or an infrastructure checkout. The example uses a read-only session and in-memory state. Expect `SignIn (Web.ServiceId): adopted`. This is the proposed action, not an actual adoption. Nothing calls apply. A second run starts with empty state and should propose adoption again.

## Run a plan in one terminal

From a project that has the provider installed, put a trusted command after `--`:

```sh
pnpm exec apple-web login --developer --persist -- pnpm exec alchemy plan --stage prod
```

The CLI opens Chrome, checks your sign-in and asks you to confirm the provider and team. It runs the command with `APPLE_WEB_SOCKET`, `APPLE_ACCOUNT`, `APPLE_PROVIDER_ID` and `APPLE_TEAM_ID` set for that process. If the account, provider or team conflicts with your environment, the command does not start. Configure the public API key separately if the stack also uses `Apple.providers()`.

The command inherits your terminal and environment. Only run code you trust. Once it exits, the CLI closes the browser, removes the socket and returns the command's exit code. Without `--persist`, the same command uses a temporary profile.

## Reuse a local browser profile

`--persist` lets Chrome keep its own browsing data, including sign-in cookies, under `~/.alchemy-apple-web/profile`. Use it only on a trusted machine. Do not copy this directory to CI, share it, or use this browser window for unrelated browsing. The CLI never exports cookies. Apple can still require a fresh sign-in or two-factor authentication. Each login starts read-only unless you explicitly supply write flags again.

```sh
pnpm exec apple-web status
pnpm exec apple-web logout
```

`status` reports whether a saved profile exists or is locked. It does not check Apple. Use `check --developer` against a running login to verify access. Stop the login before running `logout`. Confirm `LOGOUT` to remove the saved browser data. This does not revoke sessions at Apple or affect your usual browser.

## Use the web provider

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

## Apple Developer portal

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

## Sign in with Apple domains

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

## Key metadata and interactive commands

`Web.ApiKey.lookup({ id })`, `Web.ApnsKey.lookup({ id })` and `Web.SignInKey.lookup({ id })` return metadata only. For lists, use `client.listKeys('apiKey')`, `client.listKeys('apnsKey')` or `client.listKeys('signInKey')`. Only the last two require a Developer Program team. The CLI never serves key mutations over the socket.

- `apple-web create-apns-key` creates a team-wide key for sandbox and production.
- `apple-web create-sign-in-key` requires the primary app’s opaque bundle resource ID.
- `apple-web revoke-apns-key` and `apple-web revoke-sign-in-key` refuse keys shared with another service.

These commands require a separate login and confirmation. Download new keys directly from the Developer portal. If a write cannot be confirmed, inspect the portal before retrying.

`apple-web create-team-key` and `apple-web revoke-team-key` each open a separate sign-in window and require terminal confirmation. Neither command runs during a deployment. Creation grants the selected role access to **all apps**. Download the private key directly from Apple. The CLI does not download it or put it in Alchemy state. Revocation is permanent.
