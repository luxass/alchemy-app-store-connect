import { Unowned } from "alchemy/AdoptPolicy";
import { isResolved } from "alchemy/Diff";
import * as Provider from "alchemy/Provider";
import { Resource } from "alchemy/Resource";
import { Effect } from "effect";

import type { Providers } from "./index.js";
import { AppleWebApi, AppleWebError } from "./Session.js";
import type { WebsitePushProps, WebsitePushRecord } from "./WebsitePushApi.js";

type Attributes = WebsitePushRecord & { id: string; teamId: string };
export type WebsitePushId = Resource<
  "AppStoreConnect.Web.WebsitePushId",
  WebsitePushProps,
  Attributes,
  never,
  Providers,
  Pick<WebsitePushProps, "identifier">
>;
export const WebsitePushId = Resource<WebsitePushId>("AppStoreConnect.Web.WebsitePushId", {
  defaultRemovalPolicy: "retain",
});

const fail = (message: string) => Effect.fail(new AppleWebError({ message }));

export const WebsitePushIdProvider = () =>
  Provider.effect(
    WebsitePushId,
    Effect.map(AppleWebApi, (client) => {
      const find = Effect.fn(function* (identifier: string, knownId?: string) {
        if (!client.teamId) return yield* fail("Set teamId to look up WebsitePushId.");
        let id = knownId;
        if (!id) {
          const rows = yield* client.listWebsitePushIds();
          const row = rows.find((entry) => entry.identifier === identifier);
          if (!row) return undefined;
          if (!row.id)
            return yield* fail("WebsitePushId list did not expose an Apple resource ID.");
          id = row.id;
        }
        const live = yield* client.getWebsitePushId(id);
        if (live.id !== id || live.identifier !== identifier)
          return yield* fail("WebsitePushId has a different Apple ID or identifier.");
        return { ...live, id, teamId: client.teamId };
      });
      function validate(news: WebsitePushProps, output: Attributes) {
        if (
          output.teamId !== client.teamId ||
          output.identifier !== news.identifier ||
          output.name !== news.name
        )
          return fail(
            "Cannot change WebsitePushId team, identifier or name. Review the Developer portal.",
          );
        return Effect.void;
      }
      return {
        stables: ["id", "identifier", "teamId"],
        nuke: { skip: true },
        lookup: ({ identifier }) => find(identifier),
        read: Effect.fn(function* ({ olds, output }) {
          if (output && output.teamId !== client.teamId)
            return yield* fail("Cannot change WebsitePushId team.");
          const live = yield* find(output?.identifier ?? olds.identifier, output?.id);
          if (!output) return live && Unowned(live);
          if (!live) return yield* fail("WebsitePushId is missing.");
          return live;
        }),
        diff: Effect.fn(function* ({ news, output }) {
          if (!output || !isResolved(news)) return undefined;
          yield* validate(news, output);
          return { action: "noop" } as const;
        }),
        reconcile: Effect.fn(function* ({ news, output }) {
          if (!client.teamId) return yield* fail("Set teamId to register WebsitePushId.");
          if (!output) {
            const created = yield* client.createWebsitePushId(news);
            if (!created.id)
              return yield* fail("Missing Apple resource ID after WebsitePushId registration.");
            return { ...created, id: created.id, teamId: client.teamId };
          }
          yield* validate(news, output);
          return output;
        }),
        delete: () => fail("WebsitePushId must be retained. Use the CLI for explicit deletion."),
      } satisfies Provider.ProviderServiceInput<WebsitePushId>;
    }),
  );
