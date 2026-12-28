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

## Supported resources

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

For a new version, verify the archive source, update the digest and version in [the generator](scripts/generate.mjs), and review the generated diff. The generator selects supported scalar fields and checks their request and response types. Discovery keys, adoption and deletion rules live in [the lifecycle implementation](src/lifecycle.ts), not in OpenAPI.
