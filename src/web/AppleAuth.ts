import {
  AuthError,
  getAuthProvider,
  AuthProvider,
  AuthProviders,
  NeedsReauth,
  ProfileStore,
  refreshHint,
  type AuthProviderImpl,
} from "alchemy/Auth";
import { Interaction } from "alchemy/Interaction";
import { Effect, FileSystem, Path, Option, Schema } from "effect";
import { SecureRandom } from "effect/crypto/SecureRandom";

import { AppleHttp } from "./AppleHttp.js";
import { verifySession } from "./AppleLogin.js";
import { WebFailure } from "./Iris.js";
import {
  authenticatedSession,
  nativeAccount,
  type ApplePrompts,
  type NativeOptions,
} from "./NativeSession.js";
import { withNativeSession } from "./NativeSessionStore.js";

const name = "AppStoreConnect";
const configSchema = Schema.Struct({
  method: Schema.Literal("apple-account"),
  account: Schema.String,
  providerId: Schema.Number,
  teamId: Schema.optional(Schema.String),
});
type AppleProfile = typeof configSchema.Type;

function authFailure(error: unknown) {
  return new AuthError({
    message:
      error instanceof WebFailure ? error.message : "Apple authentication failed or was cancelled.",
  });
}

export function applePrompts(interaction?: Interaction["Service"]): ApplePrompts {
  function terminal() {
    if (!interaction)
      throw new WebFailure(
        "Apple needs interactive confirmation. Run Alchemy in a terminal or refresh the AppStoreConnect profile.",
      );
    return interaction.prompt;
  }
  return {
    secret: (message) =>
      Effect.runPromise(terminal().password({ message })).catch(() => {
        throw new WebFailure("Apple sign-in needs an interactive terminal.");
      }),
    confirmRemoval: (message) => Effect.runPromise(terminal().text({ message })).catch(() => ""),
    confirm: (message) =>
      Effect.runPromise(terminal().confirm({ message, initialValue: false })).catch(() => false),
  };
}

function login(config: AppleProfile) {
  return Effect.gen(function* () {
    const prompts = applePrompts(yield* Interaction);
    yield* Effect.tryPromise({
      try: (signal) => authenticatedSession(config, prompts, signal, true),
      catch: authFailure,
    });
  });
}

function read(profile: string, config: AppleProfile) {
  return Effect.tryPromise({
    try: (signal) =>
      withNativeSession(nativeAccount(config), async (cache) => {
        const saved = await cache.load();
        return !!saved && (await verifySession(new AppleHttp(saved, signal), config));
      }),
    catch: authFailure,
  }).pipe(
    Effect.flatMap((valid) =>
      valid
        ? Effect.succeed(config)
        : Effect.fail(
            new NeedsReauth({ provider: name, profile, message: refreshHint(name, profile) }),
          ),
    ),
  );
}

const implementation = {
  configSchema,
  configure: (_profile, current) =>
    Effect.gen(function* () {
      const { prompt } = yield* Interaction;
      const account = (yield* prompt.text({
        message: "Apple Account email",
        initialValue: current?.account,
      }))
        .trim()
        .toLowerCase();
      const providerId = Number(
        yield* prompt.text({
          message: "Numeric App Store Connect provider ID",
          initialValue: current?.providerId.toString(),
        }),
      );
      const teamId = (yield* prompt.text({
        message: "Developer Program team ID (optional)",
        initialValue: current?.teamId,
      })).trim();
      const config: AppleProfile = {
        method: "apple-account",
        account,
        providerId,
        ...(teamId && { teamId }),
      };
      yield* login(config);
      return config;
    }).pipe(Effect.mapError((error) => (error instanceof AuthError ? error : authFailure(error)))),
  login: (_profile, config) => login(config),
  logout: (_profile, config) =>
    Effect.tryPromise({
      try: () => withNativeSession(nativeAccount(config), (cache) => cache.clear()),
      catch: authFailure,
    }),
  details: (profile, config) =>
    read(profile, config).pipe(
      Effect.map(() => ({
        lines: [
          { key: "Account", value: config.account },
          { key: "Provider", value: String(config.providerId) },
          ...(config.teamId ? [{ key: "Team", value: config.teamId }] : []),
        ],
      })),
    ),
  read,
} satisfies AuthProviderImpl<AppleProfile, NativeOptions>;

// Standalone Effect callers need neither Alchemy's profile store nor an interactive terminal.
export const registerAppleAuth = Effect.gen(function* () {
  const registry = yield* Effect.serviceOption(AuthProviders);
  if (Option.isNone(registry)) return undefined;
  const fs = yield* Effect.serviceOption(FileSystem.FileSystem);
  const path = yield* Effect.serviceOption(Path.Path);
  const random = yield* Effect.serviceOption(SecureRandom);
  if (Option.isNone(fs) || Option.isNone(path) || Option.isNone(random)) return undefined;
  yield* AuthProvider<AppleProfile, NativeOptions>()(name, implementation).pipe(
    Effect.provideService(AuthProviders, registry.value),
    Effect.provideService(FileSystem.FileSystem, fs.value),
    Effect.provideService(Path.Path, path.value),
    Effect.provideService(SecureRandom, random.value),
  );
  return yield* getAuthProvider<AppleProfile, NativeOptions>(name).pipe(
    Effect.provideService(AuthProviders, registry.value),
  );
});

export const appleProfile = Effect.gen(function* () {
  const provider = yield* registerAppleAuth;
  const store = yield* Effect.serviceOption(ProfileStore);
  if (!provider || Option.isNone(store)) return undefined;
  const selection = yield* store.value.current;
  return yield* store.value
    .loadProviderConfig(provider, selection.name)
    .pipe(Effect.catchTag("MissingProviderConfig", () => Effect.succeed(undefined)));
});
