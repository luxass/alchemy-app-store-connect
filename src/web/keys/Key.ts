import { isDeepStrictEqual } from "node:util";

import { Unowned } from "alchemy/AdoptPolicy";
import { isResolved } from "alchemy/Diff";
import type { PropsInput } from "alchemy/Input";
import * as Provider from "alchemy/Provider";
import { Resource } from "alchemy/Resource";
import { Effect } from "effect";

import type { Providers } from "../index.js";
import { AppleWebApi, AppleWebError, type webClient } from "../session/Session.js";
import { normalizeKeyDirectory, verifyKeyFile } from "./KeyFiles.js";
import type { KeyProps } from "./KeyManagement.js";

export interface KeyAttributes {
  id: string;
  kind: KeyProps["kind"];
  providerId: number;
  teamId?: string;
  /** Only present for a file created by this resource, never for an adopted key. */
  privateKeyPath?: string;
}

/** Apple signing key, retained by default. Only the authenticated transport handles the one-time private file. */
export type Key = Resource<
  "AppStoreConnect.Web.Key",
  KeyProps,
  KeyAttributes,
  never,
  Providers,
  KeyProps
>;
const KeyResource = Resource<Key>("AppStoreConnect.Web.Key", { defaultRemovalPolicy: "retain" });
export { KeyResource as Key };

export const PrivateKey = {
  file({ directory }: { directory: string }) {
    return { type: "file" as const, directory: normalizeKeyDirectory(directory) };
  },
};

// Distribute before omitting kind to preserve the APNs environment/topic pairing.
type KeyInputs<Kind extends KeyProps["kind"], Props = KeyProps> = Props extends { kind: Kind }
  ? PropsInput<Omit<Props, "kind">>
  : never;

export type ApnsKeyProps = KeyInputs<"apnsKey">;
export type SignInKeyProps = KeyInputs<"signInKey">;
export type TeamApiKeyProps = KeyInputs<"apiKey">;
export type IndividualApiKeyProps = KeyInputs<"individualApiKey">;

export const ApnsKey = Effect.fn(function* (id: string, props: ApnsKeyProps) {
  return yield* KeyResource(id, { ...props, kind: "apnsKey" });
});

export const SignInKey = Effect.fn(function* (id: string, props: SignInKeyProps) {
  return yield* KeyResource(id, { ...props, kind: "signInKey" });
});

export const TeamApiKey = Effect.fn(function* (id: string, props: TeamApiKeyProps) {
  return yield* KeyResource(id, { ...props, kind: "apiKey" });
});

export const IndividualApiKey = Effect.fn(function* (id: string, props: IndividualApiKeyProps) {
  return yield* KeyResource(id, { ...props, kind: "individualApiKey" });
});

// Topic order is not part of the APNs access grant.
function comparableKey(props: KeyProps) {
  return props.kind === "apnsKey" && Array.isArray(props.bundleIds)
    ? { ...props, bundleIds: [...new Set<string>(props.bundleIds)].toSorted() }
    : props;
}

const fail = (message: string) => Effect.fail(new AppleWebError({ message }));

function checkPrivateKeyFile(props: KeyProps, id: string) {
  const destination = props.privateKey;
  if (destination?.type !== "file") return fail("Missing managed private key destination.");
  return Effect.tryPromise({
    try: () => verifyKeyFile(destination.directory, id, props.kind === "individualApiKey"),
    catch: () =>
      new AppleWebError({
        message: `Managed private key file for ${id} is missing or unsafe. Check permissions or restore it from backup. Do not reissue the key.`,
      }),
  });
}

type Client = ReturnType<typeof webClient>;

function identity(client: Client, props: KeyProps) {
  const developer = props.kind === "apnsKey" || props.kind === "signInKey";
  return {
    kind: props.kind,
    providerId: client.providerId,
    ...(developer && { teamId: client.teamId }),
  };
}

function validateIdentity(client: Client, props: KeyProps, output: KeyAttributes) {
  const scope = identity(client, props);
  if (
    output.providerId !== scope.providerId ||
    output.teamId !== scope.teamId ||
    output.kind !== scope.kind
  )
    return fail("Apple key provider, team or kind changed.");
  return Effect.void;
}

const validate = Effect.fn(function* (
  client: Client,
  news: KeyProps,
  output: KeyAttributes,
  olds?: KeyProps,
) {
  yield* validateIdentity(client, news, output);
  if (olds && !isDeepStrictEqual(comparableKey(olds), comparableKey(news)))
    yield* fail(
      "Apple key settings are immutable. Create and verify a separate key before revoking the old one.",
    );
  if (output.privateKeyPath !== undefined) {
    const path = yield* checkPrivateKeyFile(news, output.id);
    if (path !== output.privateKeyPath) yield* fail("Managed private key destination changed.");
  }
});

function keyLifecycle(client: Client) {
  const lookup = Effect.fn(function* (props: KeyProps) {
    const id = yield* client.findManagedKey(props);
    return id === null || id === "" ? undefined : { id, ...identity(client, props) };
  });
  return {
    stables: ["id", "kind", "providerId", "teamId"],
    nuke: { skip: true },
    lookup,
    read: Effect.fn(function* ({ olds, output }) {
      if (output) yield* validate(client, olds, output);
      const live = yield* lookup(olds);
      if (!output) return live ? Unowned(live) : undefined;
      if (live?.id !== output.id)
        return yield* fail(
          "Managed key is missing, revoked or has a different Apple ID. Inspect it before rotating.",
        );
      return output;
    }),
    diff: Effect.fn(function* ({ news, olds, output }) {
      const resolved = output != null && isResolved(news);
      if (resolved) yield* validate(client, news, output, olds);
      return resolved ? ({ action: "noop" } as const) : undefined;
    }),
    reconcile: Effect.fn(function* ({ news, olds, output }) {
      if (output) {
        yield* validate(client, news, output, olds);
        return output;
      }
      const id = yield* client.createKey(news);
      const attributes = { id, ...identity(client, news) };
      if (!news.privateKey) return attributes;
      const privateKeyPath = yield* checkPrivateKeyFile(news, id);
      return { ...attributes, privateKeyPath };
    }),
    delete: keyRemoval(client),
  } satisfies Provider.ProviderServiceInput<Key>;
}

function keyRemoval(client: Client): Provider.ProviderServiceInput<Key>["delete"] {
  return Effect.fn(function* ({ olds, output, force }) {
    if (force === true || (olds.kind !== "apnsKey" && olds.kind !== "signInKey"))
      return yield* fail("Only managed Developer keys support interactive removal.");
    if (
      output.privateKeyPath == null ||
      output.privateKeyPath === "" ||
      (output.teamId ?? "") === "" ||
      olds.privateKey?.type !== "file"
    )
      return yield* fail("Cannot revoke an adopted key or one without a managed file destination.");
    yield* validateIdentity(client, olds, output);
    return yield* client.destroyDeveloperKey({
      props: olds,
      id: output.id,
      directory: olds.privateKey.directory,
      savedPath: output.privateKeyPath,
    });
  });
}

export const KeyProvider = () =>
  Provider.effect(KeyResource, Effect.map(AppleWebApi, keyLifecycle));
