import * as Provider from 'alchemy/Provider';
import { Resource } from 'alchemy/Resource';
import { Effect } from 'effect';
import { AppleApi } from './Credentials.js';
import type { Providers } from './Providers.js';
import type { BundleIdProps } from './generated.js';
import { lifecycle, type AppleAttributes } from './lifecycle.js';

export type BundleId = Resource<
  'AppStoreConnect.BundleId', BundleIdProps, AppleAttributes<'BundleId'>, never, Providers
>;

/** Register a bundle identifier. Only its display name can change in place. */
export const BundleId = Resource<BundleId>('AppStoreConnect.BundleId', {
  defaultRemovalPolicy: 'retain',
});

export const BundleIdProvider = () => Provider.effect(
  BundleId, Effect.map(AppleApi, client => lifecycle('BundleId', client)),
);
