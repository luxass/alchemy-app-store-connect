import * as Output from 'alchemy/Output';
import { Stack } from 'alchemy/Stack';
import { Effect, Option } from 'effect';
import { AppleApi } from './AppleApi.js';
import type { AppleClient, AppleClientError, OperationId, RequestFor } from './client.js';
import { routes } from './generated/Routes.js';
import { fail } from './observed.js';

export type QueryId = {
  [K in OperationId]: (typeof routes)[K][0] extends 'GET' ? K : never
}[OperationId];
export type ActionId = Exclude<OperationId, QueryId>;

/** Read-only resources expose lookup, not a constructor or a synthetic CRUD lifecycle. */
export function lookupById<T extends { id: string }>(read: (client: AppleClient, id: string) => Effect.Effect<{ data: T }, AppleClientError>) {
  return ({ id }: { id: string | Output.Output<string> }) => Output.asOutput(id).pipe(
    Output.mapEffect((id: string) => AppleApi.use(client => read(client, id)).pipe(
      Effect.flatMap(({ data }) => data?.id === id ? Effect.succeed(data) : fail('Unexpected Apple resource ID')),
      Effect.orDie,
    )),
  );
}

/** Resolve a public GET as an Alchemy output, without persisting a managed resource. */
export function query<K extends QueryId>(operation: K, input: RequestFor<NoInfer<K>>) {
  return Output.fromEffect(Effect.gen(function* () {
    if (routes[operation]?.[0] !== 'GET') return yield* fail('Expected an Apple GET operation');
    const client = yield* AppleApi;
    return yield* client.call(operation, input);
  }).pipe(Effect.orDie));
}

/** Run explicitly outside the stack. A deployment must never replay a submission or revocation. */
export function action<K extends ActionId>(operation: K, input: RequestFor<NoInfer<K>>) {
  return Effect.gen(function* () {
    if (!Object.hasOwn(routes, operation) || !['POST', 'PATCH', 'DELETE'].includes(routes[operation][0])) {
      return yield* fail('Expected an Apple mutation');
    }
    if (Option.isSome(yield* Effect.serviceOption(Stack))) {
      return yield* fail('Run Apple actions separately from stack planning and deployment');
    }
    const client = yield* AppleApi;
    return yield* client.call(operation, input);
  });
}
