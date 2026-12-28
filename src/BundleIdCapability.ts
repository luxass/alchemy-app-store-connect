import * as Provider from 'alchemy/Provider';
import { Resource } from 'alchemy/Resource';
import { Effect } from 'effect';
import { AppleApi } from './Credentials.js';
import type { Providers } from './Providers.js';
import type { BundleIdCapabilityProps } from './generated.js';
import { lifecycle, type AppleAttributes } from './lifecycle.js';

export type BundleIdCapability = Resource<
  'AppStoreConnect.BundleIdCapability', BundleIdCapabilityProps, AppleAttributes<'BundleIdCapability'>, never, Providers
>;

/** Enable a capability that requires no additional settings. Pass the bundle's Apple ID. */
export const BundleIdCapability = Resource<BundleIdCapability>('AppStoreConnect.BundleIdCapability', {
  defaultRemovalPolicy: 'retain',
});

export const BundleIdCapabilityProvider = () => Provider.effect(
  BundleIdCapability, Effect.map(AppleApi, client => lifecycle('BundleIdCapability', client)),
);
