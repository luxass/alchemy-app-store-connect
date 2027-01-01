# @luxass/alchemy-app-store-connect

Manage App Store Connect and Apple Developer resources with [Alchemy](https://alchemy.run) v2. Define bundle IDs, TestFlight groups, subscriptions and App Store metadata in TypeScript. Preview changes before you deploy them.

**Beta.** The default provider uses Apple's public API. The optional web provider uses unofficial endpoints that Apple can change without notice. Neither requires the App Store Connect CLI (`asc`) or Fastlane.

| If you want to…                                      | Import                                     | Authentication                  |
| ---------------------------------------------------- | ------------------------------------------ | ------------------------------- |
| Manage resources in an Alchemy stack                 | `@luxass/alchemy-app-store-connect`        | App Store Connect API key       |
| Call the API directly with Effect                    | `@luxass/alchemy-app-store-connect/client` | App Store Connect API key       |
| Manage Services IDs, App Groups or iCloud containers | `@luxass/alchemy-app-store-connect/web`    | Interactive Apple Account login |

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

## Adoption and retention

- **Look up** a resource to use its ID without managing it. `Apple.App.lookup` does not take ownership of the app.
- **Adopt** an existing resource to manage its settings. Preview with `pnpm exec alchemy plan --stage dev --adopt`. Review every match and any proposed updates before running `pnpm exec alchemy deploy --stage dev --adopt`. The flag applies to the stack, not just one group.
- **Retain** is the default removal policy. Removing a resource from the stack leaves the Apple record in place. The public API cannot create or delete apps.

The example stores state locally. Keep that state between runs. If you change machines or stages, check the plan before adopting anything.

## Common workflows

The public provider supports 95 managed resources and 107 read-only lookups. The [Effect client](docs/resources.md#public-client) covers 1,342 public API operations, including actions that are not part of a resource lifecycle.

| Task                                            | Where to start                                                                           |
| ----------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Register a bundle ID and enable capabilities    | [BundleId and BundleIdCapability](docs/resources.md#bundle-ids-and-capabilities)         |
| Manage a TestFlight group                       | [Quick start](#quick-start)                                                              |
| Create subscription groups and subscriptions    | [Subscriptions and relationships](docs/resources.md#subscriptions-and-relationships)     |
| Read a certificate or send a webhook ping       | [Lookups and explicit actions](docs/resources.md#read-only-records-and-explicit-actions) |
| Upload screenshots and previews                 | [Media sets and uploads](docs/resources.md#screenshots-previews-and-other-media)         |
| Create an app through a browser session         | [Web app creation](docs/web-provider.md#use-the-web-provider)                            |
| Register App Groups and link them to bundle IDs | [Apple Developer portal](docs/web-provider.md#apple-developer-portal)                    |
| Configure Sign in with Apple                    | [Domains and return URLs](docs/web-provider.md#sign-in-with-apple-domains)               |

## Experimental web provider

For tasks that need an Apple Account, run this command in a local macOS or Linux terminal with Chrome or Chromium installed:

```sh
pnpm exec apple-web login
```

Sign in on Apple's page. The session starts read-only. Add `--developer` for Developer portal resources. The public provider never falls back to this session. A stack that uses both providers needs both forms of authentication.

See the [web provider guide](docs/web-provider.md) for a read-only preview, session storage, write permissions and interactive key management.

## Troubleshooting

- **Missing `@effect/platform-node`:** Install the compatible runtime in the same project as `alchemy`, then use `pnpm exec alchemy`.
- **Authentication fails:** Check the key type, key ID and multiline PEM contents. For a team key, use its issuer ID, not the Developer Program team ID.
- **App not found:** Check the bundle identifier and the key's app access. `dev.example.app` is an example, not an Apple resource ID.
- **Web session unavailable:** Keep the login terminal and browser open. [Verify the session](docs/web-provider.md#verify-sign-in-without-changing-an-app) before retrying.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for local checks, API generation and release instructions.

## License

[MIT](LICENSE). Apple's specification and services remain subject to Apple's terms.
