import * as Provider from 'alchemy/Provider';
import { Resource } from 'alchemy/Resource';
import { Effect } from 'effect';
import { AppleApi } from './Credentials.js';
import type { Providers } from './Providers.js';
import type { AppStoreVersionProps } from './generated.js';
import { lifecycle, type AppleAttributes } from './lifecycle.js';

export type AppStoreVersion = Resource<
  'AppStoreConnect.AppStoreVersion', AppStoreVersionProps, AppleAttributes<'AppStoreVersion'>, never, Providers
>;

/** Create a version without submitting it for review. */
export const AppStoreVersion = Resource<AppStoreVersion>('AppStoreConnect.AppStoreVersion', {
  defaultRemovalPolicy: 'retain',
});

export const AppStoreVersionProvider = () => Provider.effect(
  AppStoreVersion, Effect.map(AppleApi, client => lifecycle('AppStoreVersion', client)),
);
