import * as Provider from 'alchemy/Provider';
import { Resource } from 'alchemy/Resource';
import { Effect } from 'effect';
import { AppleApi } from './Credentials.js';
import type { Providers } from './Providers.js';
import type { BetaGroupProps } from './generated.js';
import { lifecycle, type AppleAttributes } from './lifecycle.js';

export type BetaGroup = Resource<
  'AppStoreConnect.BetaGroup', BetaGroupProps, AppleAttributes<'BetaGroup'>, never, Providers
>;

/** Manage one TestFlight group, not its builds or membership. */
export const BetaGroup = Resource<BetaGroup>('AppStoreConnect.BetaGroup', {
  defaultRemovalPolicy: 'retain',
});

export const BetaGroupProvider = () => Provider.effect(
  BetaGroup, Effect.map(AppleApi, client => lifecycle('BetaGroup', client)),
);
