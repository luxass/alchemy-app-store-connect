import * as Provider from 'alchemy/Provider';
import { Resource } from 'alchemy/Resource';
import { Effect } from 'effect';
import { AppleApi } from './Credentials.js';
import type { Providers } from './Providers.js';
import type { SubscriptionGroupProps } from './generated.js';
import { lifecycle, type AppleAttributes } from './lifecycle.js';

export type SubscriptionGroup = Resource<
  'AppStoreConnect.SubscriptionGroup', SubscriptionGroupProps, AppleAttributes<'SubscriptionGroup'>, never, Providers
>;

/** Group auto-renewable subscriptions under an app. */
export const SubscriptionGroup = Resource<SubscriptionGroup>('AppStoreConnect.SubscriptionGroup', {
  defaultRemovalPolicy: 'retain',
});

export const SubscriptionGroupProvider = () => Provider.effect(
  SubscriptionGroup, Effect.map(AppleApi, client => lifecycle('SubscriptionGroup', client)),
);
