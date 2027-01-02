# Contributing

Use Node.js 24 or later and the pnpm version in [package.json](package.json). Run `pnpm install --frozen-lockfile` from the repository root.

## Local checks

Run `pnpm test` for the offline Vitest suites. Run `pnpm typecheck` to check the source, examples and `.test-d.ts` contracts. Run `pnpm build` to bundle JavaScript and emit TypeScript declarations. None of these commands requires Apple credentials.

## Update the API

The generated files in `src/generated/` are part of the package source. You do not need the specification to build the package.

Run `pnpm generate` to download [Apple's OpenAPI archive](https://developer.apple.com/sample-code/app-store-connect/app-store-connect-openapi-specification.zip) with Node.js, extract the JSON with `unzip` and verify its SHA-256 checksum before generating the client. To work offline, pass a local file: `pnpm generate ./openapi.oas.json`. The same checksum applies.

When Apple changes the specification:

1. Run `pnpm generate:update`. It replaces the ignored `openapi.oas.json` and prints the version and checksum without changing the pin or the generated client.
2. Review the schema changes and the response corrections in `scripts/codegen/generate.ts`. Update the pinned checksum there only after reviewing the file.
3. Run `pnpm generate ./openapi.oas.json`, then `pnpm typecheck`, `pnpm build` and `pnpm test`.
4. Review the generated diff for changes to operation IDs, required inputs, and response types. Run `APPLE_OPENAPI_FILE=openapi.oas.json pnpm test` to compare the route table with the extracted specification.

`scripts/codegen/resource-policy.ts` lists discovery keys, editable fields and supported relationships. `scripts/codegen/instances.ts` and `scripts/codegen/relationships.ts` use that policy to generate resource providers. `scripts/codegen/resources.ts` checks operation categories and generates the exports and provider registration. A new endpoint does not automatically grant the provider permission to reconcile it.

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
