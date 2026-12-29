import type { AppleAttributes, BundleIdProps, Schemas } from '@luxass/alchemy-app-store-connect';
import type { AppleClient, ResponseFor } from '@luxass/alchemy-app-store-connect/client';

// Compiled but never executed. Ensure keys, required filters and request
// discriminators stay connected to the operation, not a union of all bodies.
export function typecheck(client: AppleClient) {
  const service: AppleAttributes<'BundleId'>['attributes'] = { platform: 'SERVICES' };
  const capability: Schemas['BundleIdCapability']['attributes'] = { settings: null };
  // @ts-expect-error Services IDs are observed, not valid BundleId creation inputs.
  const platform: BundleIdProps['platform'] = 'SERVICES';
  // @ts-expect-error Do not widen POST /bundleIds or the shared platform enum.
  client.call('bundleIds_createInstance', { body: { data: { type: 'bundleIds', attributes: { identifier: 'dev.example.auth', name: 'Auth', platform: 'SERVICES' } } } });
  const app: Promise<ResponseFor<'apps_getInstance'>> = client.call('apps_getInstance', { path: { id: '1' } });
  client.call('betaGroups_createInstance', { body: { data: {
    type: 'betaGroups', attributes: { name: 'External' },
    relationships: { app: { data: { type: 'apps', id: '123' } } },
  } } });
  // @ts-expect-error App ID is required.
  client.call('apps_getInstance', {});
  // @ts-expect-error A finance report requires filters.
  client.call('financeReports_getCollection', {});
  // @ts-expect-error Apple doesn't expose POST /apps.
  client.call('apps_createInstance', {});
  // @ts-expect-error Deleting a beta group relationship requires a request body.
  client.call('betaGroups_betaTesters_deleteToManyRelationship', { path: { id: '1' } });
  return app;
}
