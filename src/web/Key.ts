import { isDeepStrictEqual } from "node:util";

import { Unowned } from "alchemy/AdoptPolicy";
import { isResolved } from "alchemy/Diff";
import * as Provider from "alchemy/Provider";
import { Resource } from "alchemy/Resource";
import { Effect } from "effect";

import type { Providers } from "./index.js";
import type { KeyProps } from "./KeyManagement.js";
import { AppleWebApi, AppleWebError } from "./Session.js";

export interface KeyAttributes {
  id: string;
  kind: KeyProps["kind"];
  providerId: number;
  teamId?: string;
}

/** Retained Apple signing key. Only the login process handles the one-time private file. */
export type Key = Resource<
  "AppStoreConnect.Web.Key",
  KeyProps,
  KeyAttributes,
  never,
  Providers,
  KeyProps
>;
export const Key = Resource<Key>("AppStoreConnect.Web.Key", { defaultRemovalPolicy: "retain" });

// Topic order is not part of the APNs access grant.
function comparableKey(props: KeyProps) {
  return props.kind === "apnsKey" && Array.isArray(props.bundleIds)
    ? { ...props, bundleIds: [...new Set<string>(props.bundleIds)].toSorted() }
    : props;
}

const fail = (message: string) => Effect.fail(new AppleWebError({ message }));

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
          return live;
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
          return { id, ...identity(news) };
        }),
        delete: () =>
          fail(
            "Apple keys must be retained. Use a separate, confirmed revocation after migration.",
          ),
      } satisfies Provider.ProviderServiceInput<Key>;
    }),
  );
