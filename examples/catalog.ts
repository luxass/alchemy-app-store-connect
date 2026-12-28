import * as Alchemy from 'alchemy';
import { Effect } from 'effect';
import * as Apple from '@luxass/alchemy-app-store-connect';

// Illustrative IDs only. Use separate stages for different Apple accounts.
export default Alchemy.Stack(
  'Catalog',
  { providers: Apple.providers(), state: Alchemy.localState() },
  Effect.gen(function* () {
    const app = Apple.Queries.apps_getInstance.lookup({ path: { id: '123' } });
    const group = yield* Apple.Resources.BetaGroup('Beta', {
      create: {
        data: {
          type: 'betaGroups',
          attributes: { name: 'External' },
          relationships: { app: { data: { type: 'apps', id: app.result.data.id } } },
        },
      },
    });
    yield* Apple.Relationships.betaGroups_betaTesters('Members', {
      id: group.id,
      mode: 'add',
      data: [{ type: 'betaTesters', id: '456' }],
    });
    return { groupId: group.id };
  }),
);

// Call explicitly from a deployment that should send a ping.
export const ping = (webhookId: string) => Apple.Actions.webhookPings_createInstance('Ping', {
  body: { data: {
    type: 'webhookPings',
    relationships: { webhook: { data: { type: 'webhooks', id: webhookId } } },
  } },
});
