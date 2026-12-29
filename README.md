# @luxass/alchemy-app-store-connect

Use Node.js 24 or later. The provider and client use the public App Store Connect API. Neither needs an Apple Account session.

## Alchemy provider

Register `Apple.providers()` in your [Alchemy stack](examples/alchemy.run.ts). Set `APP_STORE_CONNECT_KEY_ID` and `APP_STORE_CONNECT_PRIVATE_KEY` (the PEM contents). For a team key, also set `APP_STORE_CONNECT_ISSUER_ID`. For an individual key, set `APP_STORE_CONNECT_KEY_TYPE=individual` instead. You can also pass credentials or an existing `AppleClient` to `Apple.providers`.

- `App.lookup({ bundleId })` references an existing app without taking ownership. Adopt an app to manage its metadata. The public API cannot create or delete apps.
- `BundleId` registers a bundle identifier. Only the name can change in place.
- `BundleIdCapability` manages one capability and its settings on a bundle ID.
- `BetaGroup` manages a TestFlight group, not its membership or builds.

All four resources default to retention. Existing matches require explicit adoption before the provider can change them.

Resource outputs expose Apple attributes directly. For example, use `bundle.id`, `bundle.identifier` and `bundle.platform`. The public client returns the original JSON:API documents.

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
4. Review the generated diff for changes to operation IDs, required inputs, and response types.
