import { isDeepStrictEqual } from "node:util";

import { Unowned } from "alchemy/AdoptPolicy";
import { isResolved } from "alchemy/Diff";
import * as Provider from "alchemy/Provider";
import { Resource } from "alchemy/Resource";
import { Effect } from "effect";

import type { Providers } from "../index.js";
import { hasPortalText } from "../PortalRecords.js";
import { AppleWebApi, AppleWebError } from "../session/Session.js";
import { WebFailure } from "../WebAccount.js";
import { normalizeDomains, type DomainProps, type DomainRecord } from "./DomainGraph.js";

// A Services ID has one configuration, not independently writable domain and URL records.
export type ServiceIdDomains = Resource<
  "AppStoreConnect.Web.ServiceIdDomains",
  DomainProps,
  DomainRecord,
  never,
  Providers,
  Pick<DomainProps, "serviceId">
>;
const ServiceIdDomainsResource = Resource<ServiceIdDomains>(
  "AppStoreConnect.Web.ServiceIdDomains",
  {
    defaultRemovalPolicy: "retain",
  },
);

export { ServiceIdDomainsResource as ServiceIdDomains };

const fail = (message: string) => Effect.fail(new AppleWebError({ message }));
const changes = Effect.fn(function* (props: DomainProps, current: DomainRecord, teamId?: string) {
  if (
    !hasPortalText(teamId) ||
    current.teamId !== teamId ||
    props.serviceId !== current.id ||
    props.primaryBundleId !== current.primaryBundleId
  ) {
    return yield* fail(
      "Cannot change the team, Services ID or primary app of a domain configuration.",
    );
  }
  const desired = yield* Effect.try({
    try: () => normalizeDomains(props),
    catch: (error) =>
      new AppleWebError({
        message: error instanceof WebFailure ? error.message : "Invalid domain configuration.",
      }),
  });
  if (
    !isDeepStrictEqual(desired.domains, current.domains) ||
    !isDeepStrictEqual(desired.returnUrls, current.returnUrls)
  ) {
    return desired;
  }
  return yield* Effect.undefined;
});

export const ServiceIdDomainsProvider = () =>
  Provider.effect(
    ServiceIdDomainsResource,
    Effect.map(
      AppleWebApi,
      (client) =>
        ({
          stables: ["id", "serviceId", "teamId", "primaryBundleId"],
          nuke: { skip: true },
          lookup: ({ serviceId }) => client.getServiceIdDomains(serviceId),
          read: Effect.fn(function* ({ olds, output }) {
            if (output && (client.teamId !== output.teamId || output.id !== olds.serviceId)) {
              return yield* fail(
                "Cannot rebind Services ID domains to another team or Services ID.",
              );
            }
            const live = yield* client.getServiceIdDomains(olds.serviceId);
            if (!output) return Unowned(live);
            if (live.primaryBundleId !== output.primaryBundleId)
              return yield* fail("The primary app changed. Review Sign in with Apple.");
            return live;
          }),
          diff: Effect.fn(function* ({ news, output }) {
            if (!output || !isResolved(news)) return yield* Effect.undefined;
            const desired = yield* changes(news, output, client.teamId);
            return { action: desired ? "update" : "noop" } as const;
          }),
          reconcile: Effect.fn(function* ({ news, output }) {
            if (!output)
              return yield* fail(
                "Configure Sign in with Apple and adopt the Services ID domain configuration first.",
              );
            const desired = yield* changes(news, output, client.teamId);
            if (!desired) return output;
            return yield* client.updateServiceIdDomains(desired, output.revision);
          }),
          delete: () =>
            fail("Services ID domains must be retained. Removing them could break sign-in."),
        }) satisfies Provider.ProviderServiceInput<ServiceIdDomains>,
    ),
  );
