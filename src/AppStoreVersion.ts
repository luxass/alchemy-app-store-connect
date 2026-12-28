import { isResolved } from 'alchemy/Diff';
import * as Provider from 'alchemy/Provider';
import { Resource } from 'alchemy/Resource';
import { Effect } from 'effect';
import { AppleApi } from './Credentials.js';
import type { Providers } from './Providers.js';
import type { AppStoreVersionProps } from './generated.js';
import type { AppleClient } from './client.js';
import { changes, fail, ownership, project, run, segment, uniqueMatch, type AppleAttributes } from './lifecycle.js';

export type AppStoreVersionLookup = Pick<AppStoreVersionProps, 'appId' | 'platform' | 'versionString'>;

export type AppStoreVersion = Resource<
  'AppStoreConnect.AppStoreVersion', AppStoreVersionProps, AppleAttributes<'AppStoreVersion'>, never, Providers, AppStoreVersionLookup
>;

/** Create a version without submitting it for review. */
export const AppStoreVersion = Resource<AppStoreVersion>('AppStoreConnect.AppStoreVersion', {
  defaultRemovalPolicy: 'retain',
});

const findAppStoreVersion = Effect.fn(function* (client: AppleClient, props: AppStoreVersionLookup) {
  if (!props.platform) return yield* fail('AppStoreVersion requires platform');
  if (!props.versionString) return yield* fail('AppStoreVersion requires versionString');
  const versions = yield* run(() => client.list(`/v1/apps/${segment(props.appId)}/appStoreVersions`));
  const matches = versions.filter(({ attributes }) =>
    attributes.platform === props.platform && attributes.versionString === props.versionString);
  return yield* uniqueMatch('AppStoreVersion', 'platform, versionString', matches, props);
});

export const AppStoreVersionProvider = () => Provider.effect(
  AppStoreVersion, Effect.map(AppleApi, client => ({
    stables: ['id'],
    lookup: Effect.fn(function* (props) {
      return yield* findAppStoreVersion(client, props);
    }),
    read: Effect.fn(function* ({ olds, output }) {
      if (output) {
        const version = yield* run(() => client.get(`/v1/appStoreVersions/${segment(output.id)}`));
        if (version) return yield* project('AppStoreVersion', version, olds, output.id);
      }
      return yield* ownership('AppStoreVersion', yield* findAppStoreVersion(client, olds), output);
    }),
    diff: Effect.fn(function* ({ news, output }) {
      if (!output || !isResolved(news)) return;
      const attributes = yield* changes('AppStoreVersion', news, output);
      return Object.keys(attributes).length ? { action: 'update' as const } : { action: 'noop' as const };
    }),
    reconcile: Effect.fn(function* ({ news, output }) {
      const attributes = yield* changes('AppStoreVersion', news, output);
      if (output) {
        if (!Object.keys(attributes).length) return output;
        const version = yield* run(() => client.update(`/v1/appStoreVersions/${segment(output.id)}`, {
          type: 'appStoreVersions', id: output.id, attributes,
        }));
        return yield* project('AppStoreVersion', version, news, output.id);
      }
      if (yield* findAppStoreVersion(client, news)) {
        return yield* fail('AppStoreVersion already exists; review the plan and adopt it');
      }
      const version = yield* run(() => client.create('/v1/appStoreVersions', {
        type: 'appStoreVersions', attributes, relationships: { app: { data: { type: 'apps', id: news.appId } } },
      }));
      return yield* project('AppStoreVersion', version, news);
    }),
    delete: Effect.fn(function* ({ output }) {
      if (output.type !== 'appStoreVersions') return yield* fail('Expected appStoreVersions state');
      yield* run(() => client.delete(`/v1/appStoreVersions/${segment(output.id)}`));
    }),
  } satisfies Provider.ProviderServiceInput<AppStoreVersion>)),
);
