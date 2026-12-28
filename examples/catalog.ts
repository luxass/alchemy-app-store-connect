import * as Alchemy from 'alchemy';
import { Effect } from 'effect';
import * as Apple from '@luxass/alchemy-app-store-connect';

// Illustrative IDs only. Use separate stages for different Apple accounts.
export default Alchemy.Stack(
  'Catalog',
  { providers: Apple.providers(), state: Alchemy.localState() },
  Effect.gen(function* () {
    const app = Apple.Queries.apps_getInstance.lookup({ path: { id: '123' } });
    const group = yield* Apple.BetaGroup('Beta', {
      appId: app.result.data.id,
      name: 'External',
    });
    const hook = yield* Apple.Webhook('Notifications', {
      id: '789',
      enabled: true,
      select: ['name'],
    });
    yield* Apple.BetaGroupsBetaTesters('Members', {
      id: group.id,
      mode: 'add',
      data: [{ type: 'betaTesters', id: '456' }],
    });
    return { groupId: group.id, webhookName: hook.observed.name };
  }),
);

// Call explicitly from a deployment that should send a ping.
export const ping = (webhookId: string) => Apple.Actions.webhookPings_createInstance('Ping', {
  body: { data: {
    type: 'webhookPings',
    relationships: { webhook: { data: { type: 'webhooks', id: webhookId } } },
  } },
});
