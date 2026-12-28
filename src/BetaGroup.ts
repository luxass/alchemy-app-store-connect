import { isResolved } from 'alchemy/Diff';
import * as Provider from 'alchemy/Provider';
import { Resource } from 'alchemy/Resource';
import { Effect } from 'effect';
import { AppleApi } from './Credentials.js';
import type { Providers } from './Providers.js';
import type { BetaGroupProps } from './generated.js';
import type { AppleClient } from './client.js';
import { changes, fail, ownership, project, run, segment, uniqueMatch, type AppleAttributes } from './lifecycle.js';

export type BetaGroupLookup = Pick<BetaGroupProps, 'appId' | 'name'>;

export type BetaGroup = Resource<
  'AppStoreConnect.BetaGroup', BetaGroupProps, AppleAttributes<'BetaGroup'>, never, Providers, BetaGroupLookup
>;

/** Manage one TestFlight group, not its builds or membership. */
export const BetaGroup = Resource<BetaGroup>('AppStoreConnect.BetaGroup', {
  defaultRemovalPolicy: 'retain',
});

const findBetaGroup = Effect.fn(function* (client: AppleClient, props: BetaGroupLookup) {
  if (!props.name) return yield* fail('BetaGroup requires name');
  const groups = yield* run(() => client.list(`/v1/apps/${segment(props.appId)}/betaGroups`));
  const matches = groups.filter(group => group.attributes.name === props.name);
  return yield* uniqueMatch('BetaGroup', 'name', matches, props);
});

export const BetaGroupProvider = () => Provider.effect(
  BetaGroup, Effect.map(AppleApi, client => ({
    stables: ['id'],
    lookup: Effect.fn(function* (props) {
      return yield* findBetaGroup(client, props);
    }),
    read: Effect.fn(function* ({ olds, output }) {
      if (output) {
        const group = yield* run(() => client.get(`/v1/betaGroups/${segment(output.id)}`));
        if (group) return yield* project('BetaGroup', group, olds, output.id);
      }
      return yield* ownership('BetaGroup', yield* findBetaGroup(client, olds), output);
    }),
    diff: Effect.fn(function* ({ news, output }) {
      if (!output || !isResolved(news)) return;
      const attributes = yield* changes('BetaGroup', news, output);
      return Object.keys(attributes).length ? { action: 'update' as const } : { action: 'noop' as const };
    }),
    reconcile: Effect.fn(function* ({ news, output }) {
      const attributes = yield* changes('BetaGroup', news, output);
      if (output) {
        if (!Object.keys(attributes).length) return output;
        const group = yield* run(() => client.update(`/v1/betaGroups/${segment(output.id)}`, {
          type: 'betaGroups', id: output.id, attributes,
        }));
        return yield* project('BetaGroup', group, news, output.id);
      }
      if (yield* findBetaGroup(client, news)) return yield* fail('BetaGroup already exists; review the plan and adopt it');
      const group = yield* run(() => client.create('/v1/betaGroups', {
        type: 'betaGroups', attributes, relationships: { app: { data: { type: 'apps', id: news.appId } } },
      }));
      return yield* project('BetaGroup', group, news);
    }),
    delete: Effect.fn(function* ({ output }) {
      if (output.type !== 'betaGroups') return yield* fail('Expected betaGroups state');
      yield* run(() => client.delete(`/v1/betaGroups/${segment(output.id)}`));
    }),
  } satisfies Provider.ProviderServiceInput<BetaGroup>)),
);
