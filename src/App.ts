import { isResolved } from 'alchemy/Diff';
import * as Provider from 'alchemy/Provider';
import { Resource } from 'alchemy/Resource';
import { Effect } from 'effect';
import { AppleApi } from './Credentials.js';
import type { Providers } from './Providers.js';
import type { AppProps } from './generated.js';
import type { AppleClient } from './client.js';
import { changes, fail, ownership, project, run, segment, uniqueMatch, type AppleAttributes } from './lifecycle.js';

export type App = Resource<
  'AppStoreConnect.App', AppProps, AppleAttributes<'App'>, never, Providers, { bundleId: string }
>;

/** Look up an existing app by bundle identifier, or adopt it to manage metadata. */
export const App = Resource<App>('AppStoreConnect.App', {
  defaultRemovalPolicy: 'retain',
});

const findApp = Effect.fn(function* (client: AppleClient, props: AppProps) {
  if (!props.bundleId) return yield* fail('App requires bundleId');
  const apps = yield* run(() => client.list(`/v1/apps?filter[bundleId]=${encodeURIComponent(props.bundleId)}`));
  return yield* uniqueMatch('App', 'bundleId', apps.filter(app => app.attributes.bundleId === props.bundleId), props);
});

export const AppProvider = () => Provider.effect(
  App, Effect.map(AppleApi, client => ({
    stables: ['id'],
    lookup: Effect.fn(function* (props) {
      return yield* findApp(client, props);
    }),
    read: Effect.fn(function* ({ olds, output }) {
      if (output) {
        const app = yield* run(() => client.get(`/v1/apps/${segment(output.id)}`));
        if (app) return yield* project('App', app, olds, output.id);
      }
      return yield* ownership('App', yield* findApp(client, olds), output);
    }),
    diff: Effect.fn(function* ({ news, output }) {
      if (!output || !isResolved(news)) return;
      const attributes = yield* changes('App', news, output);
      return Object.keys(attributes).length ? { action: 'update' as const } : { action: 'noop' as const };
    }),
    reconcile: Effect.fn(function* ({ news, output }) {
      const attributes = yield* changes('App', news, output);
      if (!output) return yield* fail('Create the app in App Store Connect, then adopt it');
      if (!Object.keys(attributes).length) return output;
      const app = yield* run(() => client.update(`/v1/apps/${segment(output.id)}`, {
        type: 'apps', id: output.id, attributes,
      }));
      return yield* project('App', app, news, output.id);
    }),
    delete: Effect.fn(function* () {
      return yield* fail('Apple does not support deleting apps through this API');
    }),
  } satisfies Provider.ProviderServiceInput<App>)),
);
