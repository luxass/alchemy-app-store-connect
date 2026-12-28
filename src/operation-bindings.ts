import { Action, type ActionClass } from 'alchemy/Action';
import type { ProviderService } from 'alchemy/Provider';
import { Resource, type LookupMethod } from 'alchemy/Resource';
import { Context, Effect } from 'effect';
import type { AppleClient, OperationId, RequestFor, ResponseFor } from './client.js';
import type { Providers } from './index.js';
import { routes } from './routes.js';
import { run } from './lifecycle.js';

// Resolve the team client in the running stack, not a module-global action
// initializer. Two stacks in the same process can use different Apple teams.
export class AppleApi extends Context.Service<AppleApi, AppleClient>()('AppStoreConnect.Api') {
  declare readonly kind: 'Credentials';
}

type QueryId = { [K in OperationId]: (typeof routes)[K][0] extends 'GET' ? K : never }[OperationId];
type MutationId = Exclude<OperationId, QueryId>;
type Query<K extends QueryId> = Resource<
  `AppStoreConnect.Query.${K}`, never, { result: ResponseFor<K> }, never, Providers, RequestFor<K>
>;
type Queries = { [K in QueryId]: LookupMethod<Query<K>> & { Type: Query<K>['Type'] } };
type Actions = { [K in MutationId]: ActionClass<
  never, `AppStoreConnect.Action.${K}`, RequestFor<K>, ResponseFor<K>, AppleApi
> };

// Avoid constructing over a thousand Alchemy classes on every import.
function lazyBinding(target: object, key: string, create: () => unknown) {
  Object.defineProperty(target, key, {
    enumerable: true, configurable: true,
    get() {
      const value = create();
      Object.defineProperty(target, key, { value, enumerable: true });
      return value;
    },
  });
}

/** GET operations are read-only Alchemy lookups. No managed state is created. */
export const Queries = {} as Queries;
/** Mutations run on apply when inputs change, including when forced. */
export const Actions = {} as Actions;

for (const [id, [method]] of Object.entries(routes)) {
  if (method === 'GET') {
    lazyBinding(Queries, id, () => Resource(`AppStoreConnect.Query.${id}`));
  } else {
    const operation = id as MutationId;
    lazyBinding(Actions, id, () => Action(`AppStoreConnect.Action.${id}`,
      (input: RequestFor<MutationId>) => Effect.flatMap(AppleApi, client => run(() => client.call(operation, input))),
    ));
  }
}

export function queryProviders(client: AppleClient): Record<string, ProviderService> {
  const services: Record<string, ProviderService> = {};
  for (const id of Object.keys(Queries) as QueryId[]) {
    services[`AppStoreConnect.Query.${id}`] = {
      list: () => Effect.succeed([]),
      lookup: input => run(async () => ({ result: await client.call(id, input) })),
      reconcile: () => Effect.die(new Error('Use .lookup() for read-only Apple operations')),
      delete: () => Effect.void,
    };
  }
  return services;
}
