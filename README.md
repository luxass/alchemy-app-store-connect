# @luxass/alchemy-app-store-connect

Use Node.js 24 or later. The provider and client use the public App Store Connect API. Neither needs an Apple Account session.

## Alchemy provider

Register `Apple.providers()` in your [Alchemy stack](examples/alchemy.run.ts). Set `APP_STORE_CONNECT_KEY_ID` and `APP_STORE_CONNECT_PRIVATE_KEY` (the PEM contents). For a team key, also set `APP_STORE_CONNECT_ISSUER_ID`. For an individual key, set `APP_STORE_CONNECT_KEY_TYPE=individual` instead. You can also pass credentials or an existing `AppleClient` to `Apple.providers`.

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

## Update the API

The generated files in `src/generated/` are part of the package source. You do not need the specification to build the package.

Run `pnpm generate` to download [Apple's OpenAPI archive](https://developer.apple.com/sample-code/app-store-connect/app-store-connect-openapi-specification.zip) with Node.js, extract the JSON with `unzip` and verify its SHA-256 checksum before generating the client. To work offline, pass a local file: `pnpm generate ./openapi.oas.json`. The same checksum applies.

When Apple changes the specification:

1. Run `pnpm generate:update`. It replaces the ignored `openapi.oas.json` and prints the version and checksum without changing the pin or the generated client.
2. Review the schema changes and the response corrections in `scripts/codegen/generate.ts`. Update the pinned checksum there only after reviewing the file.
3. Run `pnpm generate ./openapi.oas.json`, then `pnpm typecheck`, `pnpm build` and `pnpm test`.
4. Review the generated diff for changes to operation IDs, required inputs, and response types. Run `APPLE_OPENAPI_FILE=openapi.oas.json pnpm test` to compare the route table with the extracted specification.

`scripts/codegen/instances.ts` defines the reviewed discovery keys and editable fields. `scripts/codegen/relationships.ts` selects relationships with a reliable read operation. `scripts/codegen/resources.ts` checks operation categories and generates the exports and provider registration. A new endpoint does not automatically grant the provider permission to reconcile it.
