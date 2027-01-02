import { isDeepStrictEqual } from "node:util";

import { Unowned } from "alchemy/AdoptPolicy";
import { isResolved } from "alchemy/Diff";
import type { PropsInput } from "alchemy/Input";
import * as Provider from "alchemy/Provider";
import { Resource } from "alchemy/Resource";
import { Effect } from "effect";

import type { Providers } from "./index.js";
import { normalizeKeyDirectory, verifyKeyFile } from "./KeyFiles.js";
import type { KeyProps } from "./KeyManagement.js";
import { AppleWebApi, AppleWebError } from "./Session.js";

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
export const Key = Resource<Key>("AppStoreConnect.Web.Key", { defaultRemovalPolicy: "retain" });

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
  return yield* Key(id, { ...props, kind: "apnsKey" });
});

export const SignInKey = Effect.fn(function* (id: string, props: SignInKeyProps) {
  return yield* Key(id, { ...props, kind: "signInKey" });
});

export const TeamApiKey = Effect.fn(function* (id: string, props: TeamApiKeyProps) {
  return yield* Key(id, { ...props, kind: "apiKey" });
});

export const IndividualApiKey = Effect.fn(function* (id: string, props: IndividualApiKeyProps) {
  return yield* Key(id, { ...props, kind: "individualApiKey" });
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

export const KeyProvider = () =>
  Provider.effect(
    Key,
    Effect.map(AppleWebApi, (client) => {
      function identity(props: KeyProps) {
        const developer = props.kind === "apnsKey" || props.kind === "signInKey";
        return {
          kind: props.kind,
          providerId: client.providerId,
          ...(developer && { teamId: client.teamId }),
        };
      }
      const lookup = Effect.fn(function* (props: KeyProps) {
        const id = yield* client.findManagedKey(props);
        return id ? { id, ...identity(props) } : undefined;
      });
      function validate(news: KeyProps, output: KeyAttributes, olds?: KeyProps) {
        const scope = identity(news);
        if (
          output.providerId !== scope.providerId ||
          output.teamId !== scope.teamId ||
          output.kind !== scope.kind
        )
          return fail("Apple key provider, team or kind changed.");
        if (olds && !isDeepStrictEqual(comparableKey(olds), comparableKey(news)))
          return fail(
            "Apple key settings are immutable. Create and verify a separate key before revoking the old one.",
          );
        if (output.privateKeyPath !== undefined)
          return Effect.flatMap(checkPrivateKeyFile(news, output.id), (path) =>
            path === output.privateKeyPath
              ? Effect.void
              : fail("Managed private key destination changed."),
          );
        return Effect.void;
      }
      return {
        stables: ["id", "kind", "providerId", "teamId"],
        nuke: { skip: true },
        lookup,
        read: Effect.fn(function* ({ olds, output }) {
          if (output) yield* validate(olds, output);
          const live = yield* lookup(olds);
          if (!output) return live ? Unowned(live) : undefined;
          if (live?.id !== output.id)
            return yield* fail(
              "Managed key is missing, revoked or has a different Apple ID. Inspect it before rotating.",
            );
          return output;
        }),
        diff: Effect.fn(function* ({ news, olds, output }) {
          if (!output || !isResolved(news)) return undefined;
          yield* validate(news, output, olds);
          return { action: "noop" } as const;
        }),
        reconcile: Effect.fn(function* ({ news, olds, output }) {
          if (output) {
            yield* validate(news, output, olds);
            return output;
          }
          const id = yield* client.createKey(news);
          const attributes = { id, ...identity(news) };
          if (!news.privateKey) return attributes;
          const privateKeyPath = yield* checkPrivateKeyFile(news, id);
          return { ...attributes, privateKeyPath };
        }),
        delete: Effect.fn(function* ({ olds, output, force }) {
          if (force || (olds.kind !== "apnsKey" && olds.kind !== "signInKey"))
            return yield* fail("Only managed Developer keys support interactive removal.");
          if (!output.privateKeyPath || !output.teamId || olds.privateKey?.type !== "file")
            return yield* fail(
              "Cannot revoke an adopted key or one without a managed file destination.",
            );
          const scope = identity(olds);
          if (
            scope.kind !== output.kind ||
            scope.providerId !== output.providerId ||
            scope.teamId !== output.teamId
          )
            return yield* fail("Apple key provider, team or kind changed.");
          return yield* client.destroyDeveloperKey({
            props: olds,
            id: output.id,
            directory: olds.privateKey.directory,
            savedPath: output.privateKeyPath,
          });
        }),
      } satisfies Provider.ProviderServiceInput<Key>;
    }),
  );
