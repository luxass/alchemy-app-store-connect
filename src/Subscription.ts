import { isResolved } from 'alchemy/Diff';
import * as Provider from 'alchemy/Provider';
import { Resource } from 'alchemy/Resource';
import { Effect } from 'effect';
import { AppleApi } from './Credentials.js';
import type { Providers } from './Providers.js';
import type { SubscriptionProps } from './generated.js';
import type { AppleClient } from './client.js';
import { changes, fail, ownership, project, run, segment, uniqueMatch, type AppleAttributes } from './lifecycle.js';

export type SubscriptionLookup = Pick<SubscriptionProps, 'groupId' | 'productId'>;

export type Subscription = Resource<
  'AppStoreConnect.Subscription', SubscriptionProps, AppleAttributes<'Subscription'>, never, Providers, SubscriptionLookup
>;

/** Manage a subscription product, not its prices or availability. */
export const Subscription = Resource<Subscription>('AppStoreConnect.Subscription', {
  defaultRemovalPolicy: 'retain',
});

const findSubscription = Effect.fn(function* (client: AppleClient, props: SubscriptionLookup) {
  if (!props.productId) return yield* fail('Subscription requires productId');
  const subscriptions = yield* run(() => client.list(`/v1/subscriptionGroups/${segment(props.groupId)}/subscriptions`));
  const matches = subscriptions.filter(subscription => subscription.attributes.productId === props.productId);
  return yield* uniqueMatch('Subscription', 'productId', matches, props);
});

export const SubscriptionProvider = () => Provider.effect(
  Subscription, Effect.map(AppleApi, client => ({
    stables: ['id'],
    lookup: Effect.fn(function* (props) {
      return yield* findSubscription(client, props);
    }),
    read: Effect.fn(function* ({ olds, output }) {
      if (output) {
        const subscription = yield* run(() => client.get(`/v1/subscriptions/${segment(output.id)}`));
        if (subscription) return yield* project('Subscription', subscription, olds, output.id);
      }
      return yield* ownership('Subscription', yield* findSubscription(client, olds), output);
    }),
    diff: Effect.fn(function* ({ news, output }) {
      if (!output || !isResolved(news)) return;
      const attributes = yield* changes('Subscription', news, output);
      return Object.keys(attributes).length ? { action: 'update' as const } : { action: 'noop' as const };
    }),
    reconcile: Effect.fn(function* ({ news, output }) {
      const attributes = yield* changes('Subscription', news, output);
      if (output) {
        if (!Object.keys(attributes).length) return output;
        const subscription = yield* run(() => client.update(`/v1/subscriptions/${segment(output.id)}`, {
          type: 'subscriptions', id: output.id, attributes,
        }));
        return yield* project('Subscription', subscription, news, output.id);
      }
      if (yield* findSubscription(client, news)) {
        return yield* fail('Subscription already exists; review the plan and adopt it');
      }
      const subscription = yield* run(() => client.create('/v1/subscriptions', {
        type: 'subscriptions', attributes,
        relationships: { group: { data: { type: 'subscriptionGroups', id: news.groupId } } },
      }));
      return yield* project('Subscription', subscription, news);
    }),
    delete: Effect.fn(function* ({ output }) {
      if (output.type !== 'subscriptions') return yield* fail('Expected subscriptions state');
      yield* run(() => client.delete(`/v1/subscriptions/${segment(output.id)}`));
    }),
  } satisfies Provider.ProviderServiceInput<Subscription>)),
);
