import { isResolved } from 'alchemy/Diff';
import * as Provider from 'alchemy/Provider';
import { Resource } from 'alchemy/Resource';
import { Effect } from 'effect';
import { AppleApi } from './AppleApi.js';
import type { AppleClient, Schemas } from './client.js';
import { changes, fail, missing, observed, ownership, records, unique } from './observed.js';
import type { Providers } from './Providers.js';

type AppLookup = { bundleId: string };
export type AppProps = Omit<NonNullable<Schemas['AppUpdateRequest']['data']['attributes']>, 'bundleId'> & AppLookup;
type AppAttributes = Pick<Schemas['App'], 'id' | 'type' | 'attributes'>;

export type App = Resource<'AppStoreConnect.App', AppProps, AppAttributes, never, Providers, AppLookup>;
export const App = Resource<App>('AppStoreConnect.App', { defaultRemovalPolicy: 'retain' });

const findApp = Effect.fn(function* (client: AppleClient, { bundleId }: AppLookup) {
  if (!bundleId) return yield* fail('App requires bundleId');
  const apps = yield* records(client.pages('apps_getCollection', { query: { 'filter[bundleId]': [bundleId] } }));
  const app = yield* unique('App', apps.filter(app => app.attributes?.bundleId === bundleId));
  if (app) return yield* observed(app, 'apps');
});

const appPatch = Effect.fn(function* ({ bundleId, ...attributes }: AppProps, output: AppAttributes) {
  if (output.attributes?.bundleId !== bundleId) return yield* fail('Cannot change App.bundleId');
  return changes(attributes, output.attributes);
});

export const AppProvider = () => Provider.effect(App, Effect.map(AppleApi, client => ({
  stables: ['id'],
  nuke: { skip: true },
  lookup: props => findApp(client, props),
  read: Effect.fn(function* ({ olds, output }) {
    if (output) {
      const response = yield* client.call('apps_getInstance', { path: { id: output.id } }).pipe(
        Effect.catchTag('AppleHttpError', missing),
      );
      if (response) return yield* observed(response.data, 'apps', output.id);
    }
    return yield* ownership(yield* findApp(client, olds), output);
  }),
  diff: Effect.fn(function* ({ news, output }) {
    if (!output || !isResolved(news)) return;
    const patch = yield* appPatch(news, output);
    return { action: Object.keys(patch).length ? 'update' : 'noop' } as const;
  }),
  reconcile: Effect.fn(function* ({ news, output }) {
    if (!output) return yield* fail('Create the app in App Store Connect and adopt it before managing metadata');
    const attributes = yield* appPatch(news, output);
    if (!Object.keys(attributes).length) return output;
    const { id } = output;
    const response = yield* client.call('apps_updateInstance', {
      path: { id }, body: { data: { type: 'apps', id, attributes } },
    });
    return yield* observed(response.data, 'apps', id);
  }),
  delete: () => fail('The public API does not support deleting apps'),
} satisfies Provider.ProviderServiceInput<App>)));
