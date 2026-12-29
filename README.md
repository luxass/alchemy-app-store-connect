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

The package registers 85 native resources. The four above have handwritten providers. The [generated exports](src/generated/index.ts) include 42 more resources that support creation, 27 that manage existing records only, and 12 relationships. For example, `Device` can rename an enrolled device, but enrollment is an explicit action. `Webhook` can manage the URL, events, name and enabled flag without putting a signing secret in state.

```ts
const app = Apple.App.lookup({ bundleId: 'com.example.app' });
const group = yield* Apple.SubscriptionGroup('Premium', {
  appId: app.id,
  referenceName: 'Premium',
});

yield* Apple.Subscription('Monthly', {
  groupId: group.id,
  productId: 'com.example.premium.monthly',
  name: 'Monthly',
});
```

A membership such as `BetaGroupBetaTester` manages one pair of IDs, not the entire tester list. A to-one relationship such as `AppStoreVersionBuild` manages the selected build for a version. The provider does not submit or release that version.

### Read-only records and explicit actions

[Read-only exports](src/generated/Lookups.ts) such as `Apple.Certificate.lookup({ id })` resolve to Alchemy outputs. They have no create or delete lifecycle. `Apple.query` accepts any public GET operation and returns the response as an Alchemy output. For example:

```ts
const territories = Apple.query('territories_getCollection', {});
```

Use `Apple.action` outside the stack for a single explicit mutation. It returns an Effect that requires `AppleApi`. For example, this prepares a webhook ping but does not send it:

```ts
const ping = Apple.action('webhookPings_createInstance', {
  body: { data: {
    type: 'webhookPings',
    relationships: { webhook: { data: { type: 'webhooks', id: webhookId } } },
  } },
}).pipe(Effect.provideService(Apple.AppleApi, client));
```

Run the Effect only when you intend to send the request. The provider does not schedule submissions, revocations, bulk replacements or upload finalization during drift checks. The action interface covers individual API calls, not multi-step workflows such as transferring an asset to an upload URL.

## Public client

```ts
import { AppleClient } from '@luxass/alchemy-app-store-connect/client';
import { Effect, Redacted } from 'effect';

const client = new AppleClient({
  type: 'team',
  issuerId,
  keyId,
  privateKey: Redacted.make(privateKeyPem),
});

const apps = await Effect.runPromise(client.call('apps_getCollection', {
  query: { 'filter[bundleId]': ['com.example.app'] },
}));
```

For an individual API key, set `type` to `individual` and omit `issuerId`.

`call` takes an Apple operation ID and its `path`, `query`, and `body` inputs. It returns the full response document. Use `pages` with the same arguments to stream paginated documents, including their related records. HTTP failures, including 404, produce an `AppleHttpError` with `status` and `errors`.

For operations that offer both JSON and CSV, pass `'text/csv'` as the third argument to `call` to request CSV instead of JSON. The client returns CSV as a string and gzip downloads as `Uint8Array`.

## Update the API

The generated files in `src/generated/` are part of the package source. You do not need the specification to build the package.

1. Download [Apple's OpenAPI archive](https://developer.apple.com/sample-code/app-store-connect/app-store-connect-openapi-specification.zip) and extract `openapi.oas.json` into the repository root.
2. For a new release, review the schema changes and the response corrections in `scripts/generate.mjs`. Update the SHA-256 checksum for the extracted JSON file.
3. Run `pnpm generate`, then `pnpm build` and `pnpm test`.
4. Review the generated diff for changes to operation IDs, required inputs, and response types. Run `APPLE_OPENAPI_FILE=openapi.oas.json pnpm test` to compare the route table with the extracted specification.

`scripts/instances.mjs` defines the reviewed discovery keys and editable fields. `scripts/relationships.mjs` selects relationships with a reliable read operation. `scripts/resources.mjs` checks operation categories and generates the exports and provider registration. A new endpoint does not automatically grant the provider permission to reconcile it.
