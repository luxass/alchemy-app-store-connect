import { Action, type ActionClass } from 'alchemy/Action';
import * as Provider from 'alchemy/Provider';
import { Resource, type ResourceClass } from 'alchemy/Resource';
import { Effect } from 'effect';
import { AppleApi } from './Credentials.js';
import type { Providers } from './Providers.js';
import type { OperationId, RequestFor, ResponseFor } from './client.js';
import { run } from './lifecycle.js';
import type { routes } from './routes.js';

type QueryId = { [K in OperationId]: (typeof routes)[K][0] extends 'GET' ? K : never }[OperationId];
type MutationId = Exclude<OperationId, QueryId>;
type Query<K extends QueryId> = Resource<
  `AppStoreConnect.Query.${K}`, never, { result: ResponseFor<K> }, never, Providers, RequestFor<K>
>;

export type QueryBinding<K extends QueryId> = ResourceClass<Query<K>>;
export type ActionBinding<K extends MutationId> = ActionClass<
  never, `AppStoreConnect.Action.${K}`, RequestFor<K>, ResponseFor<K>, AppleApi
>;

/** GET bindings expose .lookup() but never write resource state. */
export function query<K extends QueryId>(id: K): QueryBinding<K> {
  return Resource<Query<K>>(`AppStoreConnect.Query.${id}`);
}

// Raw GETs have no lifecycle or ownership decisions. Only the operation ID varies.
export function queryProvider<K extends QueryId>(id: K, resource: QueryBinding<NoInfer<K>>) {
  return Provider.effect(resource, Effect.map(AppleApi, client => ({
    lookup: (input: RequestFor<K>) => run(async () => ({ result: await client.call(id, input) })),
    reconcile: () => Effect.die(new Error('Use .lookup() for read-only Apple operations')),
    delete: () => Effect.void,
  })));
}

/** Resolve credentials in the running stack, never in a cached action initializer. */
export function action<K extends MutationId>(id: K): ActionBinding<K> {
  return Action(`AppStoreConnect.Action.${id}` as const, (input: RequestFor<K>) =>
    Effect.flatMap(AppleApi, client => run(() => client.call(id, input))));
}
