import { isResolved } from 'alchemy/Diff';
import * as Provider from 'alchemy/Provider';
import { Resource } from 'alchemy/Resource';
import { Effect } from 'effect';
import { AppleApi } from './AppleApi.js';
import type { AppleClient, Schemas } from './client.js';
import { changes, fail, missing, observed, ownership, records, unique } from './observed.js';
import type { Providers } from './Providers.js';

export type BetaGroupProps = Schemas['BetaGroupCreateRequest']['data']['attributes'] & { appId: string };
type BetaGroupLookup = Pick<BetaGroupProps, 'appId' | 'name'>;
type BetaGroupAttributes = Pick<Schemas['BetaGroup'], 'id' | 'type' | 'attributes'> & { appId: string };

export type BetaGroup = Resource<'AppStoreConnect.BetaGroup', BetaGroupProps, BetaGroupAttributes, never, Providers, BetaGroupLookup>;
export const BetaGroup = Resource<BetaGroup>('AppStoreConnect.BetaGroup', { defaultRemovalPolicy: 'retain' });

const findGroup = Effect.fn(function* (client: AppleClient, { appId, name }: BetaGroupLookup) {
  if (!appId || !name) return yield* fail('BetaGroup requires appId and name');
  const groups = yield* records(client.pages('apps_betaGroups_getToManyRelated', { path: { id: appId } }));
  const group = yield* unique('BetaGroup', groups.filter(group => group.attributes?.name === name));
  if (group) return { ...yield* observed(group, 'betaGroups'), appId };
});

const groupPatch = Effect.fn(function* (props: BetaGroupProps, output: BetaGroupAttributes) {
  const { appId, isInternalGroup, hasAccessToAllBuilds, ...mutable } = props;
  if (appId !== output.appId) return yield* fail('Cannot change the parent app of BetaGroup');
  if (!props.name) return yield* fail('BetaGroup requires name');
  if (isInternalGroup !== undefined && isInternalGroup !== output.attributes?.isInternalGroup) {
    return yield* fail('Cannot change BetaGroup.isInternalGroup');
  }
  if (hasAccessToAllBuilds !== undefined && hasAccessToAllBuilds !== output.attributes?.hasAccessToAllBuilds) {
    return yield* fail('Cannot change BetaGroup.hasAccessToAllBuilds');
  }
  return changes(mutable, output.attributes);
});

export const BetaGroupProvider = () => Provider.effect(BetaGroup, Effect.map(AppleApi, client => ({
  stables: ['id', 'appId'],
  lookup: props => findGroup(client, props),
  read: Effect.fn(function* ({ olds, output }) {
    if (output) {
      const response = yield* client.call('betaGroups_getInstance', { path: { id: output.id } }).pipe(
        Effect.catchTag('AppleHttpError', missing),
      );
      if (response) return { ...yield* observed(response.data, 'betaGroups', output.id), appId: output.appId };
    }
    return yield* ownership(yield* findGroup(client, olds), output);
  }),
  diff: Effect.fn(function* ({ news, output }) {
    if (!output || !isResolved(news)) return;
    const patch = yield* groupPatch(news, output);
    return { action: Object.keys(patch).length ? 'update' : 'noop' } as const;
  }),
  reconcile: Effect.fn(function* ({ news, output }) {
    const { appId, ...attributes } = news;
    if (!output) {
      if (yield* findGroup(client, news)) return yield* fail('BetaGroup already exists; review the plan and adopt it');
      const created = yield* client.call('betaGroups_createInstance', {
        body: { data: {
          type: 'betaGroups', attributes,
          relationships: { app: { data: { type: 'apps', id: appId } } },
        } },
      });
      return { ...yield* observed(created.data, 'betaGroups'), appId };
    }
    const patch = yield* groupPatch(news, output);
    if (!Object.keys(patch).length) return output;
    const { id } = output;
    const response = yield* client.call('betaGroups_updateInstance', {
      path: { id }, body: { data: { type: 'betaGroups', id, attributes: patch } },
    });
    return { ...yield* observed(response.data, 'betaGroups', id), appId };
  }),
  delete: ({ output }) => client.call('betaGroups_deleteInstance', { path: { id: output.id } }).pipe(
    Effect.catchTag('AppleHttpError', missing),
  ),
} satisfies Provider.ProviderServiceInput<BetaGroup>)));
