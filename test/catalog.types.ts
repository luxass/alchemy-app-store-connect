import * as Apple from '@luxass/alchemy-app-store-connect';

// Type-only regression cases. Compiled by pnpm check, never deployed.
export function checkBindings() {
  Apple.BundleId.lookup({ identifier: 'dev.example.app' });
  Apple.AppInfoLocalization.lookup({ appInfoId: '123', locale: 'en-US' });
  Apple.BetaGroup.lookup({ appId: '123', name: 'External' });
  // @ts-expect-error Looking up a subscription requires its parent group.
  Apple.Subscription.lookup({ productId: 'premium.monthly' });
  Apple.Webhook('Hook', { id: '123', enabled: false });
  Apple.Resources.BetaGroup('External', { appId: '123', name: 'External testers' });
  Apple.Device('Test', { name: 'Test device', platform: 'IOS', udid: 'device-id' });
  // @ts-expect-error A new TestFlight group needs a parent app.
  Apple.Resources.BetaGroup('External', { name: 'External' });
  // @ts-expect-error A created device must have a UDID.
  Apple.Device('Test', { name: 'Test device', platform: 'IOS' });
  // @ts-expect-error Unknown flat attribute.
  Apple.Webhook('Hook', { id: '123', unsupported: true });
  Apple.Resources.Webhook('Hook', {
    id: '123', update: { attributes: { enabled: true } }, select: ['name'],
  });
  Apple.Resources.Actor.lookup({ id: '123', select: ['actorType'] });
  // @ts-expect-error App Store Connect does not expose app creation.
  Apple.Resources.App('App', { create: { data: { type: 'apps' } } });
  // @ts-expect-error A read-only record has no update contract.
  Apple.Resources.Actor('Actor', { id: '123', update: {} });
  // @ts-expect-error Select only attributes of this Apple record.
  Apple.Resources.Actor.lookup({ id: '123', select: ['publicLinkEnabled'] });
  // @ts-expect-error TestFlight membership has no replace operation.
  Apple.Relationships.betaGroups_betaTesters('Members', { id: '123', mode: 'replace', data: [] });
  // @ts-expect-error GET is never a mutation action.
  Apple.Actions.apps_getInstance('App', { path: { id: '123' } });
  // @ts-expect-error A lookup cannot send a mutation.
  Apple.Queries.apps_updateInstance.lookup({});
}
