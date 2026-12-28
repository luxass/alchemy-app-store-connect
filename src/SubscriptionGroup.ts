import { isResolved } from 'alchemy/Diff';
import * as Provider from 'alchemy/Provider';
import { Resource } from 'alchemy/Resource';
import { Effect } from 'effect';
import { AppleApi } from './Credentials.js';
import type { Providers } from './Providers.js';
import type { SubscriptionGroupProps } from './generated.js';
import type { AppleClient } from './client.js';
import { changes, fail, ownership, project, run, segment, uniqueMatch, type AppleAttributes } from './lifecycle.js';

export type SubscriptionGroupLookup = Pick<SubscriptionGroupProps, 'appId' | 'referenceName'>;

export type SubscriptionGroup = Resource<
  'AppStoreConnect.SubscriptionGroup', SubscriptionGroupProps, AppleAttributes<'SubscriptionGroup'>, never, Providers, SubscriptionGroupLookup
>;

/** Group auto-renewable subscriptions under an app. */
export const SubscriptionGroup = Resource<SubscriptionGroup>('AppStoreConnect.SubscriptionGroup', {
  defaultRemovalPolicy: 'retain',
});

const findSubscriptionGroup = Effect.fn(function* (client: AppleClient, props: SubscriptionGroupLookup) {
  if (!props.referenceName) return yield* fail('SubscriptionGroup requires referenceName');
  const groups = yield* run(() => client.list(`/v1/apps/${segment(props.appId)}/subscriptionGroups`));
  const matches = groups.filter(group => group.attributes.referenceName === props.referenceName);
  return yield* uniqueMatch('SubscriptionGroup', 'referenceName', matches, props);
});

export const SubscriptionGroupProvider = () => Provider.effect(
  SubscriptionGroup, Effect.map(AppleApi, client => ({
    stables: ['id'],
    lookup: Effect.fn(function* (props) {
      return yield* findSubscriptionGroup(client, props);
    }),
    read: Effect.fn(function* ({ olds, output }) {
      if (output) {
        const group = yield* run(() => client.get(`/v1/subscriptionGroups/${segment(output.id)}`));
        if (group) return yield* project('SubscriptionGroup', group, olds, output.id);
      }
      return yield* ownership('SubscriptionGroup', yield* findSubscriptionGroup(client, olds), output);
    }),
    diff: Effect.fn(function* ({ news, output }) {
      if (!output || !isResolved(news)) return;
      const attributes = yield* changes('SubscriptionGroup', news, output);
      return Object.keys(attributes).length ? { action: 'update' as const } : { action: 'noop' as const };
    }),
    reconcile: Effect.fn(function* ({ news, output }) {
      const attributes = yield* changes('SubscriptionGroup', news, output);
      if (output) {
        if (!Object.keys(attributes).length) return output;
        const group = yield* run(() => client.update(`/v1/subscriptionGroups/${segment(output.id)}`, {
          type: 'subscriptionGroups', id: output.id, attributes,
        }));
        return yield* project('SubscriptionGroup', group, news, output.id);
      }
      if (yield* findSubscriptionGroup(client, news)) {
        return yield* fail('SubscriptionGroup already exists; review the plan and adopt it');
      }
      const group = yield* run(() => client.create('/v1/subscriptionGroups', {
        type: 'subscriptionGroups', attributes, relationships: { app: { data: { type: 'apps', id: news.appId } } },
      }));
      return yield* project('SubscriptionGroup', group, news);
    }),
    delete: Effect.fn(function* ({ output }) {
      if (output.type !== 'subscriptionGroups') return yield* fail('Expected subscriptionGroups state');
      yield* run(() => client.delete(`/v1/subscriptionGroups/${segment(output.id)}`));
    }),
  } satisfies Provider.ProviderServiceInput<SubscriptionGroup>)),
);
