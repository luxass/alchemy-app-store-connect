import assert from 'node:assert/strict';
import { generateOperations } from './operations.mjs';
import { generateCatalog } from './catalog.mjs';
import { generateProviders } from './providers.mjs';
import { generateNativeInputs } from './native-inputs.mjs';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

// Apple's openapi.oas.json from the App Store Connect API 4.6.1 archive.
const raw = readFileSync(process.argv[2] ?? 'openapi.oas.json');
assert.equal(createHash('sha256').update(raw).digest('hex'),
  'ba2ab338aa3ecb68948aefa5514d56d22df933422b9d8b5b25f17569e0d3e259');
const spec = JSON.parse(raw);
const { components: { schemas }, paths } = spec;
const routes = generateOperations(spec);
const { catalog, relationships } = generateCatalog(spec, routes);

// Only expose scalar fields we can read back. A PATCH field alone does not
// imply it is safe to manage (for example changing an app's bundle ID).
const resources = {
  App: ['primaryLocale', 'accessibilityUrl', 'subscriptionStatusUrl', 'subscriptionStatusUrlForSandbox'],
  BundleId: ['identifier', 'name', 'platform'],
  BundleIdCapability: ['capabilityType'],
  BetaGroup: ['name', 'isInternalGroup', 'hasAccessToAllBuilds', 'publicLinkEnabled', 'publicLinkLimitEnabled', 'publicLinkLimit', 'feedbackEnabled'],
  AppInfoLocalization: ['locale', 'name', 'subtitle', 'privacyPolicyUrl', 'privacyChoicesUrl', 'privacyPolicyText'],
  AppStoreVersion: ['platform', 'versionString', 'copyright', 'releaseType', 'earliestReleaseDate'],
  AppStoreVersionLocalization: ['locale', 'description', 'keywords', 'marketingUrl', 'promotionalText', 'supportUrl', 'whatsNew'],
  SubscriptionGroup: ['referenceName'],
  Subscription: ['productId', 'name', 'subscriptionPeriod', 'reviewNote', 'groupLevel'],
};

generateNativeInputs(spec, catalog);
generateProviders(spec, catalog, relationships, routes, Object.keys(resources));

function scalar(field) {
  if (field.$ref) return scalar(schemas[field.$ref.split('/').pop()]);
  if (field.enum) return field.enum.map(value => JSON.stringify(value)).join(' | ');
  assert(['string', 'integer', 'boolean'].includes(field.type));
  return field.type === 'integer' ? 'number' : field.type;
}

const output = ['// Generated from Apple API 4.6.1 by scripts/generate.mjs. Do not edit.'];
const bindings = {};
for (const [name, fields] of Object.entries(resources)) {
  const response = schemas[name].properties;
  const [type] = response.type.enum;
  const create = schemas[name + 'CreateRequest']?.properties.data.properties;
  const patch = schemas[name + 'UpdateRequest'].properties.data.properties.attributes.properties;
  const item = paths[`/v1/${type}/{id}`];
  assert(item.patch);
  if (name !== 'App') assert(create && paths[`/v1/${type}`].post && item.delete);
  const relationship = create?.relationships?.required[0];
  const parent = relationship && create.relationships.properties[relationship].properties.data.properties.type.enum[0];
  assert(paths[parent ? `/v1/${parent}/{id}/${type}` : `/v1/${type}`].get);
  const required = create?.attributes.required ?? [];
  const writable = fields.filter(key => patch[key] && key !== 'versionString' && key !== 'capabilityType');
  const parentKey = relationship === 'bundleId' ? 'bundleId' : relationship && `${relationship}Id`;
  bindings[name] = { type, relationship, parent, parentKey, fields, required, writable, getById: !!item.get };
  output.push('', `export interface ${name}Props {`);
  if (relationship) output.push(`  ${parentKey}: string;`);
  if (name === 'App') output.push('  bundleId: string;');
  for (const key of fields) {
    const field = (create?.attributes.properties ?? patch)[key];
    assert.equal(scalar(field), scalar(response.attributes.properties[key]));
    if (writable.includes(key)) assert.equal(scalar(field), scalar(patch[key]));
    output.push(`  ${key}${required.includes(key) ? '' : '?'}: ${scalar(field)};`);
  }
  output.push('}');
}
output.push('', 'export interface ResourceProps {');
for (const name of Object.keys(resources)) output.push(`  ${name}: ${name}Props;`);
output.push('}', '', `export const bindings = ${JSON.stringify(bindings, null, 2)} as const;`, '');
writeFileSync(new URL('../src/generated.ts', import.meta.url), output.join('\n'));
