import { isResolved } from 'alchemy/Diff';
import * as Provider from 'alchemy/Provider';
import { Resource } from 'alchemy/Resource';
import { Effect } from 'effect';
import { AppleApi } from './Credentials.js';
import type { Providers } from './Providers.js';
import type { AppStoreVersionLocalizationProps } from './generated.js';
import type { AppleClient } from './client.js';
import { changes, fail, ownership, project, run, segment, uniqueMatch, type AppleAttributes } from './lifecycle.js';

export type AppStoreVersionLocalizationLookup = Pick<AppStoreVersionLocalizationProps, 'appStoreVersionId' | 'locale'>;

export type AppStoreVersionLocalization = Resource<
  'AppStoreConnect.AppStoreVersionLocalization', AppStoreVersionLocalizationProps, AppleAttributes<'AppStoreVersionLocalization'>, never, Providers, AppStoreVersionLocalizationLookup
>;

/** Manage version-specific copy for one locale. */
export const AppStoreVersionLocalization = Resource<AppStoreVersionLocalization>('AppStoreConnect.AppStoreVersionLocalization', {
  defaultRemovalPolicy: 'retain',
});

const findVersionLocalization = Effect.fn(function* (client: AppleClient, props: AppStoreVersionLocalizationLookup) {
  if (!props.locale) return yield* fail('AppStoreVersionLocalization requires locale');
  const locales = yield* run(() => client.list(
    `/v1/appStoreVersions/${segment(props.appStoreVersionId)}/appStoreVersionLocalizations`,
  ));
  const matches = locales.filter(locale => locale.attributes.locale === props.locale);
  return yield* uniqueMatch('AppStoreVersionLocalization', 'locale', matches, props);
});

export const AppStoreVersionLocalizationProvider = () => Provider.effect(
  AppStoreVersionLocalization, Effect.map(AppleApi, client => ({
    stables: ['id'],
    lookup: Effect.fn(function* (props) {
      return yield* findVersionLocalization(client, props);
    }),
    read: Effect.fn(function* ({ olds, output }) {
      if (output) {
        const locale = yield* run(() => client.get(`/v1/appStoreVersionLocalizations/${segment(output.id)}`));
        if (locale) return yield* project('AppStoreVersionLocalization', locale, olds, output.id);
      }
      return yield* ownership('AppStoreVersionLocalization', yield* findVersionLocalization(client, olds), output);
    }),
    diff: Effect.fn(function* ({ news, output }) {
      if (!output || !isResolved(news)) return;
      const attributes = yield* changes('AppStoreVersionLocalization', news, output);
      return Object.keys(attributes).length ? { action: 'update' as const } : { action: 'noop' as const };
    }),
    reconcile: Effect.fn(function* ({ news, output }) {
      const attributes = yield* changes('AppStoreVersionLocalization', news, output);
      if (output) {
        if (!Object.keys(attributes).length) return output;
        const locale = yield* run(() => client.update(`/v1/appStoreVersionLocalizations/${segment(output.id)}`, {
          type: 'appStoreVersionLocalizations', id: output.id, attributes,
        }));
        return yield* project('AppStoreVersionLocalization', locale, news, output.id);
      }
      if (yield* findVersionLocalization(client, news)) {
        return yield* fail('AppStoreVersionLocalization already exists; review the plan and adopt it');
      }
      const locale = yield* run(() => client.create('/v1/appStoreVersionLocalizations', {
        type: 'appStoreVersionLocalizations', attributes,
        relationships: { appStoreVersion: { data: { type: 'appStoreVersions', id: news.appStoreVersionId } } },
      }));
      return yield* project('AppStoreVersionLocalization', locale, news);
    }),
    delete: Effect.fn(function* ({ output }) {
      if (output.type !== 'appStoreVersionLocalizations') return yield* fail('Expected appStoreVersionLocalizations state');
      yield* run(() => client.delete(`/v1/appStoreVersionLocalizations/${segment(output.id)}`));
    }),
  } satisfies Provider.ProviderServiceInput<AppStoreVersionLocalization>)),
);
