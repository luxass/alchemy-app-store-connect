import * as Provider from 'alchemy/Provider';
import { Resource } from 'alchemy/Resource';
import { Effect } from 'effect';
import { AppleApi } from './Credentials.js';
import type { Providers } from './Providers.js';
import type { AppStoreVersionLocalizationProps } from './generated.js';
import { lifecycle, type AppleAttributes } from './lifecycle.js';

export type AppStoreVersionLocalization = Resource<
  'AppStoreConnect.AppStoreVersionLocalization', AppStoreVersionLocalizationProps, AppleAttributes<'AppStoreVersionLocalization'>, never, Providers
>;

/** Manage version-specific copy for one locale. */
export const AppStoreVersionLocalization = Resource<AppStoreVersionLocalization>('AppStoreConnect.AppStoreVersionLocalization', {
  defaultRemovalPolicy: 'retain',
});

export const AppStoreVersionLocalizationProvider = () => Provider.effect(
  AppStoreVersionLocalization, Effect.map(AppleApi, client => lifecycle('AppStoreVersionLocalization', client)),
);
