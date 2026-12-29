import assert from 'node:assert/strict';

// Observed in GET /v1/bundleIds?include=bundleIdCapabilities on API 4.6.1.
// Never widen the common platform enum: Apple also uses it for POST inputs.
export function observedResponses(spec) {
  const schemas = { ...spec.components.schemas };
  const bundle = structuredClone(schemas.BundleId);
  const fields = bundle.properties.attributes.properties;
  assert.deepEqual(fields.platform, { $ref: '#/components/schemas/BundleIdPlatform' });
  assert(!schemas.BundleIdPlatform.enum.includes('SERVICES'), 'Review the Services ID override');
  fields.platform = { oneOf: [fields.platform, { enum: ['SERVICES'] }] };
  schemas.BundleId = bundle;

  const capability = structuredClone(schemas.BundleIdCapability);
  const settings = capability.properties.attributes.properties.settings;
  assert.equal(settings.type, 'array');
  assert(!settings.nullable, 'Review the nullable capability settings override');
  settings.nullable = true;
  schemas.BundleIdCapability = capability;
  return schemas;
}
