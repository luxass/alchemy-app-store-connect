# alchemy-app-store-connect

Manage App Store Connect resources with Alchemy v2. This provider uses Apple's public API and a team API key. It does not automate the App Store Connect website.

## Try it locally

Use Node.js 24 or later and the pnpm version in `package.json`. The provider targets `alchemy@2.0.0-beta.88` and `effect@~4.2.0`. It is not published yet.

```sh
pnpm install --frozen-lockfile
pnpm check
pnpm test
```

The tests use temporary signing keys, mocked HTTP responses and Alchemy's in-memory state. They do not need an Apple account. `pnpm test` builds the package and runs a stack through Alchemy's planner and apply engine.

## Configure a stack

Use an [App Store Connect team API key](https://developer.apple.com/documentation/appstoreconnectapi/creating-api-keys-for-app-store-connect-api) with only the permissions your resources need. Set these environment variables in the process that runs Alchemy:

- `APP_STORE_CONNECT_ISSUER_ID`: team key issuer ID.
- `APP_STORE_CONNECT_KEY_ID`: key ID.
- `APP_STORE_CONNECT_PRIVATE_KEY`: contents of the `.p8` file, including the header, footer and line breaks. Do not pass a file path.

Keep the key out of source control and resource props. You can also pass `{ issuerId, keyId, privateKey }` to `Apple.providers()`. Use separate state for each Apple team.

The following stack finds an existing app and manages a TestFlight group. Change the bundle identifier and group name before you run it.

```ts
import * as Alchemy from 'alchemy';
import { Effect } from 'effect';
import * as Apple from '@luxass/alchemy-app-store-connect';

export default Alchemy.Stack(
  'TestFlight',
  { providers: Apple.providers(), state: Alchemy.localState() },
  Effect.gen(function* () {
    const app = Apple.App.lookup({ bundleId: 'dev.example.app' });
    const group = yield* Apple.BetaGroup('External', {
      appId: app.id,
      name: 'External testers',
      feedbackEnabled: true,
    });
    return { groupId: group.id };
  }),
);
```

See [the type-checked example](examples/alchemy.run.ts). To check your credentials without writing to Apple, start with `App.lookup` and return `{ appId: app.id }` instead of declaring the group. Run a plan in your Alchemy project before deploying. A deployment with the group declaration can create a real TestFlight group.

## Public API coverage

The [coverage matrix](COVERAGE.md) maps all **1,342 operations** in Apple's public App Store Connect API 4.6.1 to Alchemy. This is contract and dispatch coverage, not live verification. The bindings do not bypass Apple permissions or automate multi-step tasks such as signing, uploading an asset to a separate URL or submitting an entire release.

| Alchemy API | Count | Use it for |
| --- | ---: | --- |
| `Apple.Resources` | 199 | Named records: 166 have at least one mutation and 33 are read-only. |
| `Apple.Relationships` | 56 | Manage membership, ordering or a link between records. |
| `Apple.Queries` | 851 | Use any public GET as a read-only lookup. |
| `Apple.Actions` | 491 | Explicitly run any public POST, PATCH or DELETE on apply. |

These counts overlap. A resource can use several operations. Lookups and actions also expose those same operations individually. The nine convenience resources below offer shorter inputs for common cases. Do not manage one Apple record from two declarations.

### Manage a record

Use `id` to adopt an existing record, or supply `create` with Apple's JSON:API request body to make a new one. The provider does not search for a matching name before a catalog create. Treat `create` as immutable initialization data. Use `update` to manage PATCH fields. Alchemy supplies the record type and ID. `select` reads additional attributes into `observed` without managing their values.

```ts
const hook = yield* Apple.Resources.Webhook('Notifications', {
  id: '123',
  update: { attributes: { enabled: true } },
  select: ['name'],
});
```

The catalog includes 181 records with a direct GET. For the other 18, Apple exposes no direct read by ID. The provider tracks the ID and declared updates but cannot verify the record or detect remote changes. Even with GET, it can compare only the fields Apple returns. Use relationship resources for membership changes. If a create fails after Apple accepts it, inspect the account and adopt the resulting ID before retrying.

### Look up data and manage relationships

```ts
const app = Apple.Queries.apps_getInstance.lookup({ path: { id: '123' } });
const group = yield* Apple.Resources.BetaGroup('Beta', {
  create: { data: {
    type: 'betaGroups', attributes: { name: 'External' },
    relationships: { app: { data: { type: 'apps', id: app.result.data.id } } },
  } },
});
yield* Apple.Relationships.betaGroups_betaTesters('Members', {
  id: group.id, mode: 'add', data: [{ type: 'betaTesters', id: '456' }],
});
```

`add` and `remove` target only the specified members. Omitting a previously added member does not remove it. `replace` sets the entire relationship, including order. Only modes supported by the endpoint are available. For 16 write-only relationships, the provider compares the last input rather than reading Apple. Removing a relationship declaration never unlinks records.

### Run an explicit action

```ts
yield* Apple.Actions.webhookPings_createInstance('Ping', {
  body: { data: {
    type: 'webhookPings',
    relationships: { webhook: { data: { type: 'webhooks', id: '123' } } },
  } },
});
```

Actions run on the first apply, when their inputs change or when forced. They do not undo their effects on destroy. Keep irreversible actions such as review submissions and deletions in a separate, manually approved stack. Alchemy may persist inputs and outputs. Protect your state, and avoid passing plaintext passwords or webhook secrets through resource props or actions.

### Call Apple directly

The `@luxass/alchemy-app-store-connect/client` entry point exports `AppleClient`, `Operations`, `Schemas`, `RequestFor` and `ResponseFor`. Use `client.call('apps_getInstance', { path: { id: '123' } })` to retrieve one response including its JSON:API metadata. Calls and query lookups return one page, not an aggregated list. The optional third argument selects a response media type. CSV and gzip responses return `Uint8Array`.

See the [type-checked catalog example](examples/catalog.ts) for a complete stack.

## Convenience resources

| Resource | First match | Scope |
| --- | --- | --- |
| `App` | Bundle identifier | Read-only `.lookup` or adopt an app to update selected URLs and the primary locale. Create the app manually. |
| `BundleId` | Identifier | Register a bundle ID or update its name. |
| `BundleIdCapability` | Bundle record ID and capability type | Enable capabilities that need no extra settings. Pass `bundle.id`, not the reverse-DNS identifier. |
| `BetaGroup` | App ID and name | TestFlight group settings, not testers or builds. |
| `AppInfoLocalization` | App info ID and locale | Localized name, subtitle and privacy details. Supply the app info record ID, not the app ID. |
| `AppStoreVersion` | App ID, platform and version string | Version metadata and release settings. Does not submit a build for review. |
| `AppStoreVersionLocalization` | Version ID and locale | Localized listing text, keywords and URLs. |
| `SubscriptionGroup` | App ID and reference name | Subscription group name. |
| `Subscription` | Group ID and product ID | Product metadata and period, not prices or territories. |

See [the generated inputs](src/generated.ts) for the exact fields. Apple may reject changes based on permissions, review status or product history.

## Ownership and deletion

`App.lookup` does not put the app under management. For managed resources, the first read checks for a unique match. If one exists, review it before using Alchemy's `--adopt` option. Adoption can update the fields in your declaration.

After creation or adoption, the provider follows the Apple record ID. It sends only changed fields. Omitting an optional field leaves its current value on Apple unchanged. The provider rejects parent changes and changes to immutable identifiers instead of replacing resources.

All resources default to `retain`. Removing a declaration or destroying a stack drops its state but leaves the Apple record in place. Override this with Alchemy's `RemovalPolicy.destroy()` only if you intend to delete the record. The public API cannot delete apps.

## Update the API contracts

Download [Apple's OpenAPI archive](https://developer.apple.com/sample-code/app-store-connect/app-store-connect-openapi-specification.zip) and extract `openapi.oas.json`. Run `pnpm generate /path/to/openapi.oas.json`. The generator checks the SHA-256 digest of the 4.6.1 snapshot before it reads the schema.

For a new version, verify the archive source, update the digest and version in [the generator](scripts/generate.mjs), and review the generated diff. The generator emits request and response types, routes, instance bindings, convenience inputs and the coverage matrix. Run `APPLE_OPENAPI_FILE=/path/to/openapi.oas.json pnpm test` to compare the operation table with Apple's archive. Without the file, the offline tests still exercise every generated route and Alchemy binding. The contract tests use synthetic requests to verify dispatch, not production-valid payloads for every Apple workflow.
