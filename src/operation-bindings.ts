import { Action, type ActionClass } from 'alchemy/Action';
import type { Provider } from 'alchemy/Provider';
import type { Layer } from 'effect/Layer';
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
export type QueryLayer<K extends QueryId> = Layer<Provider<Query<K>>, never, AppleApi>;
export type ActionBinding<K extends MutationId> = ActionClass<
  never, `AppStoreConnect.Action.${K}`, RequestFor<K>, ResponseFor<K>, AppleApi
>;

/** GET bindings expose .lookup() but never write resource state. */
export function query<K extends QueryId>(id: K): QueryBinding<K> {
  return Resource<Query<K>>(`AppStoreConnect.Query.${id}`);
}

/** Resolve credentials in the running stack, never in a cached action initializer. */
export function action<K extends MutationId>(id: K): ActionBinding<K> {
  return Action(`AppStoreConnect.Action.${id}` as const, (input: RequestFor<K>) =>
    Effect.flatMap(AppleApi, client => run(() => client.call(id, input))));
}
