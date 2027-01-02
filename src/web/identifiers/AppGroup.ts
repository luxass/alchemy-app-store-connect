import { Unowned } from "alchemy/AdoptPolicy";
import { isResolved } from "alchemy/Diff";
import * as Provider from "alchemy/Provider";
import { Resource } from "alchemy/Resource";
import { Effect } from "effect";

import type { Providers } from "../index.js";
import { hasPortalText, matchesPortalIdentifier } from "../PortalRecords.js";
import { AppleWebApi, AppleWebError } from "../session/Session.js";
import type { IdentifierProps, IdentifierRecord } from "./Identifiers.js";

type Attributes = IdentifierRecord & { teamId: string };
export type AppGroup = Resource<
  "AppStoreConnect.Web.AppGroup",
  IdentifierProps,
  Attributes,
  never,
  Providers,
  Pick<IdentifierProps, "identifier">
>;
const AppGroupResource = Resource<AppGroup>("AppStoreConnect.Web.AppGroup", {
  defaultRemovalPolicy: "retain",
});

export { AppGroupResource as AppGroup };

const fail = (message: string) => Effect.fail(new AppleWebError({ message }));

export const AppGroupProvider = () =>
  Provider.effect(
    AppGroupResource,
    Effect.map(AppleWebApi, (client) => {
      const find = Effect.fn(function* (identifier: string) {
        if (!hasPortalText(client.teamId)) return yield* fail("Set teamId to look up AppGroup.");
        const record = yield* client.findIdentifier("appGroup", identifier);
        return record ? { ...record, teamId: client.teamId } : undefined;
      });
      function validate(news: IdentifierProps, output: Attributes) {
        if (matchesPortalIdentifier(client.teamId, news, output)) return Effect.void;
        return fail(
          "Cannot change AppGroup team, identifier or name. Review the Developer portal.",
        );
      }
      return {
        stables: ["id", "identifier", "teamId"],
        nuke: { skip: true },
        lookup: ({ identifier }) => find(identifier),
        read: Effect.fn(function* ({ olds, output }) {
          if (output && output.teamId !== client.teamId)
            return yield* fail("Cannot change AppGroup team.");
          const live = yield* find(output?.identifier ?? olds.identifier);
          if (!output) return live && Unowned(live);
          if (live?.id !== output.id)
            return yield* fail("AppGroup is missing or has a different Apple ID.");
          return live;
        }),
        diff: Effect.fn(function* ({ news, output }) {
          if (!output || !isResolved(news)) return yield* Effect.undefined;
          yield* validate(news, output);
          return { action: "noop" } as const;
        }),
        reconcile: Effect.fn(function* ({ news, output }) {
          if (!hasPortalText(client.teamId)) return yield* fail("Set teamId to register AppGroup.");
          if (!output)
            return { ...(yield* client.createIdentifier("appGroup", news)), teamId: client.teamId };
          yield* validate(news, output);
          return output;
        }),
        delete: () => fail("AppGroup must be retained."),
      } satisfies Provider.ProviderServiceInput<AppGroup>;
    }),
  );
