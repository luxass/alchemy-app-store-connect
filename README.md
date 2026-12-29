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

Use a named resource such as `Apple.Webhook` or `Apple.Device`. Supply `id` to adopt an existing record. For a new record, omit `id` and pass the required fields. The provider sends mutable attributes on creation and manages them on later deployments. It rejects changes to creation-only fields. `select` reads additional attributes into `observed` without managing them.

```ts
const hook = yield* Apple.Webhook('Notifications', {
  id: '123',
  enabled: true,
  select: ['name'],
});
```

The catalog exports the same constructors under `Apple.Resources`, except for the nine names with separate convenience resources listed below. Keep the same constructor for an existing declaration: `Apple.BetaGroup` and `Apple.Resources.BetaGroup` have different state identities. Catalog creates do not search by name. When all required relationships point to individual records, supply parent IDs such as `appId`. For complex links, use `relationships` and `included`. Explicit `create` and `update` documents are still supported, but cannot be mixed with flat inputs.

The catalog includes 181 records with a direct GET. For the other 18, Apple exposes no direct read by ID. The provider tracks the ID and declared updates but cannot verify the record or detect remote changes. Even with GET, it can compare only the fields Apple returns. Use relationship resources for membership changes. If a create fails after Apple accepts it, inspect the account and adopt the resulting ID before retrying.

### Look up data and manage relationships

```ts
const app = Apple.Queries.apps_getInstance.lookup({ path: { id: '123' } });
const group = yield* Apple.BetaGroup('Beta', {
  appId: app.result.data.id,
  name: 'External',
});
yield* Apple.BetaGroupsBetaTesters('Members', {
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

Use the client directly when you don’t need an Alchemy stack. By default it reads the same environment variables as `Apple.providers()`.

```ts
import { AppleClient } from '@luxass/alchemy-app-store-connect/client';

const client = new AppleClient();
for await (const page of client.pages('bundleIds_getCollection', {
  query: { include: ['bundleIdCapabilities'] },
})) {
  console.log(page.data.map(bundle => bundle.attributes?.identifier));
}
```

`pages` follows Apple’s pagination links and preserves each page’s included records. For one response, use `client.call('apps_getInstance', { path: { id: '123' } })`. Its optional third argument selects a response media type. CSV and gzip responses return `Uint8Array`.

See the [type-checked catalog example](examples/catalog.ts) for a complete stack.

## Convenience resources

Use `.lookup` to read an existing record without adopting it. Pass only the fields in the **First match** column. For example, to find an existing TestFlight group without changing it:

```ts
const app = Apple.App.lookup({ bundleId: 'dev.example.app' });
const group = Apple.BetaGroup.lookup({ appId: app.id, name: 'External' });
return { groupId: group.id };
```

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

For managed convenience resources, the first read checks for a unique match. If one exists, review it before using Alchemy's `--adopt` option. Adoption can update the fields in your declaration.

After creation or adoption, the provider follows the Apple record ID. It sends only changed fields. Omitting an optional field leaves its current value on Apple unchanged. The provider rejects parent changes and changes to immutable identifiers instead of replacing resources.

All resources default to `retain`. Removing a declaration or destroying a stack drops its state but leaves the Apple record in place. Override this with Alchemy's `RemovalPolicy.destroy()` only if you intend to delete the record. The public API cannot delete apps.

## Provider implementation

Each resource module declares its Alchemy resource, inputs and provider layer. For examples, see [BetaGroup](src/BetaGroup.ts) and [Webhook](src/Resources/Webhook.ts). [Providers.ts](src/Providers.ts) registers these layers with `Provider.collection` and `Layer.mergeAll`. The layers share one [Apple client per stack](src/Credentials.ts).

Each provider implements its own `read`, `diff`, `reconcile` and `delete` methods. Look for the Apple operation IDs in the resource module. For example, [Webhook](src/Resources/Webhook.ts) can read, create, update and delete. [AgeRatingDeclaration](src/Resources/AgeRatingDeclaration.ts) can only update an existing record.

Edit the nine convenience providers directly. For the generated modules in `src/Resources` and `src/Relationships`, change the [instance template](scripts/instance-module.mjs) or [relationship template](scripts/relationship-module.mjs), then regenerate. [Instance.ts](src/Instance.ts) and [Relationship.ts](src/Relationship.ts) contain shared validation, state projections and comparisons. [scripts/providers.mjs](scripts/providers.mjs) generates the registration list. Raw GET lookups share a [read-only provider](src/operation-bindings.ts).

## Local key storage (optional)

The separate `@luxass/alchemy-app-store-connect/bootstrap` entry point uses the 1Password CLI v2 (`op`). Sign in to the intended account locally. Do not call it from an Alchemy resource or a CI job. Ordinary provider imports never run `op`.

```ts
import { bootstrapAppleKey } from '@luxass/alchemy-app-store-connect/bootstrap';

// A fresh synthetic P-256 key, not an Apple credential.
await bootstrapAppleKey({ mode: 'test', vault: 'Sandbox' });
```

Test mode creates a unique document, reads it back and archives its returned ID, even on verification failure. Archiving is not deletion. If creation returns no trustworthy ID, inspect the vault before retrying. An interrupted process or a failed archive can require manual cleanup.

For a real key, download the file in Apple's portal. Supply `vault`, `title` and `file` to each mode. `plan` checks the file and title without writing. `import` creates a new document and compares its bytes with the original. `verify` checks an existing document without changing it. The CLI must be able to list the vault and read the document. Use unique titles and do not run concurrent imports. No mode deletes the file or checks the key's role, validity or status with Apple.

## Observed response fields

Apple returns Services IDs in bundle ID lookups with platform `SERVICES`. It can also return `null` for capability settings. The [type generator](scripts/types.mjs) accounts for both differences in the response types. The snapshot, platform filter and creation inputs stay unchanged.

## Update the API contracts

Download [Apple's OpenAPI archive](https://developer.apple.com/sample-code/app-store-connect/app-store-connect-openapi-specification.zip) and extract `openapi.oas.json`. Run `pnpm generate /path/to/openapi.oas.json`. The generator checks the SHA-256 digest of the 4.6.1 snapshot before it reads the schema.

For a new version, verify the archive source, update the digest and version in [the generator](scripts/generate.mjs), and review the generated diff. The generator emits request and response types, routes, instance bindings, convenience inputs and the coverage matrix. Run `APPLE_OPENAPI_FILE=/path/to/openapi.oas.json pnpm test` to compare the operation table with Apple's archive. Without the file, the offline tests still exercise every generated route and Alchemy binding. The contract tests use synthetic requests to verify dispatch, not production-valid payloads for every Apple workflow.
