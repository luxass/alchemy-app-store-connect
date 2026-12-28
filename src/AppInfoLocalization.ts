import * as Provider from 'alchemy/Provider';
import { Resource } from 'alchemy/Resource';
import { Effect } from 'effect';
import { AppleApi } from './Credentials.js';
import type { Providers } from './Providers.js';
import type { AppInfoLocalizationProps } from './generated.js';
import { lifecycle, type AppleAttributes } from './lifecycle.js';

export type AppInfoLocalization = Resource<
  'AppStoreConnect.AppInfoLocalization', AppInfoLocalizationProps, AppleAttributes<'AppInfoLocalization'>, never, Providers
>;

/** Manage a locale on an app information record, not the app ID itself. */
export const AppInfoLocalization = Resource<AppInfoLocalization>('AppStoreConnect.AppInfoLocalization', {
  defaultRemovalPolicy: 'retain',
});

export const AppInfoLocalizationProvider = () => Provider.effect(
  AppInfoLocalization, Effect.map(AppleApi, client => lifecycle('AppInfoLocalization', client)),
);
