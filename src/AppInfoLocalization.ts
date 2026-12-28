import { isResolved } from 'alchemy/Diff';
import * as Provider from 'alchemy/Provider';
import { Resource } from 'alchemy/Resource';
import { Effect } from 'effect';
import { AppleApi } from './Credentials.js';
import type { Providers } from './Providers.js';
import type { AppInfoLocalizationProps } from './generated.js';
import type { AppleClient } from './client.js';
import { changes, fail, ownership, project, run, segment, uniqueMatch, type AppleAttributes } from './lifecycle.js';

export type AppInfoLocalizationLookup = Pick<AppInfoLocalizationProps, 'appInfoId' | 'locale'>;

export type AppInfoLocalization = Resource<
  'AppStoreConnect.AppInfoLocalization', AppInfoLocalizationProps, AppleAttributes<'AppInfoLocalization'>, never, Providers, AppInfoLocalizationLookup
>;

/** Manage a locale on an app information record, not the app ID itself. */
export const AppInfoLocalization = Resource<AppInfoLocalization>('AppStoreConnect.AppInfoLocalization', {
  defaultRemovalPolicy: 'retain',
});

const findAppInfoLocalization = Effect.fn(function* (client: AppleClient, props: AppInfoLocalizationLookup) {
  if (!props.locale) return yield* fail('AppInfoLocalization requires locale');
  const locales = yield* run(() => client.list(`/v1/appInfos/${segment(props.appInfoId)}/appInfoLocalizations`));
  const matches = locales.filter(locale => locale.attributes.locale === props.locale);
  return yield* uniqueMatch('AppInfoLocalization', 'locale', matches, props);
});

export const AppInfoLocalizationProvider = () => Provider.effect(
  AppInfoLocalization, Effect.map(AppleApi, client => ({
    stables: ['id'],
    lookup: Effect.fn(function* (props) {
      return yield* findAppInfoLocalization(client, props);
    }),
    read: Effect.fn(function* ({ olds, output }) {
      if (output) {
        const locale = yield* run(() => client.get(`/v1/appInfoLocalizations/${segment(output.id)}`));
        if (locale) return yield* project('AppInfoLocalization', locale, olds, output.id);
      }
      return yield* ownership('AppInfoLocalization', yield* findAppInfoLocalization(client, olds), output);
    }),
    diff: Effect.fn(function* ({ news, output }) {
      if (!output || !isResolved(news)) return;
      const attributes = yield* changes('AppInfoLocalization', news, output);
      return Object.keys(attributes).length ? { action: 'update' as const } : { action: 'noop' as const };
    }),
    reconcile: Effect.fn(function* ({ news, output }) {
      const attributes = yield* changes('AppInfoLocalization', news, output);
      if (output) {
        if (!Object.keys(attributes).length) return output;
        const locale = yield* run(() => client.update(`/v1/appInfoLocalizations/${segment(output.id)}`, {
          type: 'appInfoLocalizations', id: output.id, attributes,
        }));
        return yield* project('AppInfoLocalization', locale, news, output.id);
      }
      if (yield* findAppInfoLocalization(client, news)) {
        return yield* fail('AppInfoLocalization already exists; review the plan and adopt it');
      }
      const locale = yield* run(() => client.create('/v1/appInfoLocalizations', {
        type: 'appInfoLocalizations', attributes,
        relationships: { appInfo: { data: { type: 'appInfos', id: news.appInfoId } } },
      }));
      return yield* project('AppInfoLocalization', locale, news);
    }),
    delete: Effect.fn(function* ({ output }) {
      if (output.type !== 'appInfoLocalizations') return yield* fail('Expected appInfoLocalizations state');
      yield* run(() => client.delete(`/v1/appInfoLocalizations/${segment(output.id)}`));
    }),
  } satisfies Provider.ProviderServiceInput<AppInfoLocalization>)),
);
