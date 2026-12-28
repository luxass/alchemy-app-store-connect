import * as Provider from 'alchemy/Provider';
import { Resource } from 'alchemy/Resource';
import { Effect } from 'effect';
import { AppleApi } from './Credentials.js';
import type { Providers } from './Providers.js';
import type { SubscriptionProps } from './generated.js';
import { lifecycle, type AppleAttributes } from './lifecycle.js';

export type Subscription = Resource<
  'AppStoreConnect.Subscription', SubscriptionProps, AppleAttributes<'Subscription'>, never, Providers
>;

/** Manage a subscription product, not its prices or availability. */
export const Subscription = Resource<Subscription>('AppStoreConnect.Subscription', {
  defaultRemovalPolicy: 'retain',
});

export const SubscriptionProvider = () => Provider.effect(
  Subscription, Effect.map(AppleApi, client => lifecycle('Subscription', client)),
);
