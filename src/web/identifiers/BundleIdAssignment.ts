import { Unowned } from "alchemy/AdoptPolicy";
import { isResolved } from "alchemy/Diff";
import * as Provider from "alchemy/Provider";
import { Resource } from "alchemy/Resource";
import { Effect } from "effect";

import type { Providers } from "../index.js";
import { hasPortalText } from "../PortalRecords.js";
import { AppleWebApi, AppleWebError } from "../session/Session.js";
import type { AssignmentProps } from "./Assignments.js";

type Attributes = AssignmentProps & { id: string; teamId: string };
export type BundleIdAssignment = Resource<
  "AppStoreConnect.Web.BundleIdAssignment",
  AssignmentProps,
  Attributes,
  never,
  Providers,
  AssignmentProps
>;
const BundleIdAssignmentResource = Resource<BundleIdAssignment>(
  "AppStoreConnect.Web.BundleIdAssignment",
  { defaultRemovalPolicy: "retain" },
);

export { BundleIdAssignmentResource as BundleIdAssignment };

const fail = (message: string) => Effect.fail(new AppleWebError({ message }));
function toAttributes({ bundleId, kind, targetId }: AssignmentProps, teamId: string) {
  return {
    id: JSON.stringify([teamId, bundleId, kind, targetId]),
    bundleId,
    kind,
    targetId,
    teamId,
  };
}

export const BundleIdAssignmentProvider = () =>
  Provider.effect(
    BundleIdAssignmentResource,
    Effect.map(AppleWebApi, (client) => {
      const find = Effect.fn(function* (props: AssignmentProps) {
        if (!hasPortalText(client.teamId))
          return yield* fail("Set teamId to read bundle ID assignments.");
        return (yield* client.hasAssignment(props))
          ? toAttributes(props, client.teamId)
          : undefined;
      });
      function validate(props: AssignmentProps, output: Attributes) {
        if (!hasPortalText(client.teamId) || output.id !== toAttributes(props, client.teamId).id) {
          return fail("Cannot change the team or endpoints of a bundle ID assignment.");
        }
        return Effect.void;
      }
      return {
        stables: ["id", "teamId", "bundleId", "targetId", "kind"],
        nuke: { skip: true },
        lookup: find,
        read: Effect.fn(function* ({ olds, output }) {
          if (output) yield* validate(olds, output);
          const live = yield* find(olds);
          if (!output) return live && Unowned(live);
          if (!live)
            return yield* fail("Assignment was removed. Review it in the Developer portal.");
          return live;
        }),
        diff: Effect.fn(function* ({ news, output }) {
          if (!output || !isResolved(news)) return yield* Effect.undefined;
          yield* validate(news, output);
          return { action: "noop" } as const;
        }),
        reconcile: Effect.fn(function* ({ news, output }) {
          if (!hasPortalText(client.teamId))
            return yield* fail("Set teamId before adding an assignment.");
          if (output) {
            yield* validate(news, output);
            return output;
          }
          if (yield* find(news))
            return yield* fail("Assignment already exists. Review it before adoption.");
          yield* client.addAssignment(news);
          return toAttributes(news, client.teamId);
        }),
        delete: () => fail("Bundle ID assignments must be retained."),
      } satisfies Provider.ProviderServiceInput<BundleIdAssignment>;
    }),
  );
