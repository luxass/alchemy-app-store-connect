import * as Provider from 'alchemy/Provider';
import { Resource } from 'alchemy/Resource';
import { Effect } from 'effect';
import { AppleApi } from './Credentials.js';
import type { Providers } from './Providers.js';
import type { AppProps } from './generated.js';
import { lifecycle, type AppleAttributes } from './lifecycle.js';

export type App = Resource<
  'AppStoreConnect.App', AppProps, AppleAttributes<'App'>, never, Providers, { bundleId: string }
>;

/** Look up an existing app by bundle identifier, or adopt it to manage metadata. */
export const App = Resource<App>('AppStoreConnect.App', {
  defaultRemovalPolicy: 'retain',
});

export const AppProvider = () => Provider.effect(
  App, Effect.map(AppleApi, client => lifecycle('App', client)),
);
