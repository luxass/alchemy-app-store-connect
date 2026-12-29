import assert from 'node:assert/strict';

const quote = JSON.stringify;

function union(types) {
  return [...new Set(types)].join(' | ') || 'never';
}

function objectType({ properties = {}, required = [], additionalProperties }) {
  // Apple's anyOf branches can require fields typed only in the enclosing schema.
  const names = new Set([...Object.keys(properties), ...required]);
  const fields = [];
  for (const name of names) {
    const type = Object.hasOwn(properties, name) ? schemaType(properties[name]) : 'unknown';
    fields.push(`${quote(name)}${required.includes(name) ? '' : '?'}: ${type};`);
  }
  if (additionalProperties) {
    const value = additionalProperties === true ? 'unknown' : schemaType(additionalProperties);
    fields.push(`[key: string]: ${value};`);
  }
  if (!fields.length) return additionalProperties === false ? 'Record<string, never>' : 'object';
  return `{ ${fields.join(' ')} }`;
}

function schemaType(schema) {
  const parts = [];
  if (schema.$ref) {
    const name = schema.$ref.split('/').pop().replaceAll('~1', '/').replaceAll('~0', '~');
    parts.push(`Schemas[${quote(name)}]`);
  }
  if (schema.enum) {
    parts.push(`(${union(schema.enum.map(value => quote(value)))})`);
  } else if (schema.type === 'object' || schema.properties || schema.required || schema.additionalProperties !== undefined) {
    parts.push(objectType(schema));
  } else if (schema.type === 'array') {
    parts.push(`Array<${schemaType(schema.items ?? {})}>`);
  } else if (schema.type === 'integer' || schema.type === 'number') {
    parts.push('number');
  } else if (schema.type === 'string') {
    parts.push(schema.format === 'binary' ? 'Uint8Array' : 'string');
  } else if (schema.type === 'boolean') {
    parts.push('boolean');
  }
  for (const item of schema.allOf ?? []) parts.push(`(${schemaType(item)})`);
  for (const alternatives of [schema.oneOf, schema.anyOf]) {
    if (alternatives) parts.push(`(${union(alternatives.map(schemaType))})`);
  }
  const type = parts.join(' & ') || 'unknown';
  return schema.nullable ? `${type} | null` : type;
}

function inputType(path, operation) {
  const fields = [];
  for (const location of ['path', 'query']) {
    // Operation parameters override path-level parameters with the same name and location.
    const parameters = new Map();
    for (const parameter of [...path.parameters ?? [], ...operation.parameters ?? []]) {
      if (parameter.in === location) parameters.set(parameter.name, parameter);
    }
    if (!parameters.size) continue;
    const properties = Object.create(null);
    const required = [];
    for (const { name, schema, required: mandatory } of parameters.values()) {
      properties[name] = schema;
      if (location === 'path' || mandatory) required.push(name);
    }
    fields.push(`${location}${required.length ? '' : '?'}: ${objectType({ properties, required })};`);
  }
  if (operation.requestBody) {
    const bodies = Object.values(operation.requestBody.content).map(media => schemaType(media.schema));
    fields.push(`body: ${union(bodies)};`);
  }
  return `{ ${fields.join(' ')} }`;
}

function successTypes(responses) {
  const formats = [];
  const outputs = [];
  for (const [status, response] of Object.entries(responses)) {
    if (!status.startsWith('2')) continue;
    const content = Object.entries(response.content ?? {});
    if (status === '204' || !content.length) {
      outputs.push('void');
      continue;
    }
    for (const [mime, media] of content) {
      formats.push(quote(mime));
      const json = mime === 'application/json' || mime.endsWith('+json');
      outputs.push(json ? schemaType(media.schema) : 'Uint8Array');
    }
  }
  return { output: union(outputs), formats: union(formats) };
}

export function generateTypes(spec) {
  const lines = [
    '// Generated from the App Store Connect API by scripts/generate.mjs. Do not edit.',
    '',
    'export interface Schemas {',
  ];
  // Apple 4.6.1 returns Services IDs and null settings on GET /bundleIds.
  // Correct only the response fields, not the shared enum used by POST and filters.
  const schemas = structuredClone(spec.components.schemas);
  const bundle = schemas.BundleId.properties.attributes.properties;
  const settings = schemas.BundleIdCapability.properties.attributes.properties.settings;
  assert.equal(bundle.platform.$ref, '#/components/schemas/BundleIdPlatform');
  assert(!schemas.BundleIdPlatform.enum.includes('SERVICES') && !settings.nullable,
    'Review bundle response fields after the schema upgrade');
  bundle.platform = { oneOf: [bundle.platform, { enum: ['SERVICES'] }] };
  settings.nullable = true;

  for (const [name, schema] of Object.entries(schemas)) {
    lines.push(`  ${quote(name)}: ${schemaType(schema)};`);
  }
  lines.push('}', '', 'export interface Operations {');
  for (const path of Object.values(spec.paths)) {
    for (const operation of Object.values(path)) {
      if (!operation.operationId) continue;
      const { output, formats } = successTypes(operation.responses);
      lines.push(`  ${quote(operation.operationId)}: {`,
        `    input: ${inputType(path, operation)};`,
        `    output: ${output};`,
        `    formats: ${formats};`,
        '  };');
    }
  }
  lines.push('}', '');
  return lines.join('\n');
}
