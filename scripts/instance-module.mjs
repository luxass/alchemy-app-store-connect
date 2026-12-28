// Generate concrete providers, not runtime switches over API operations.
// A record with no GET can track explicit changes but cannot report drift.
function fetchRecord(name, { get }) {
  if (!get) return '';
  return `
    const fetch${name} = Effect.fn(function* (id: string, props: DocumentProps) {
      const response = yield* run(() => orMissing(client.call('${get}', { path: { id } })));
      if (!response) return undefined;
      return yield* observedState('${name}', props, response, id);
    });
`;
}

function read(name, { get, type, update, delete: remove }) {
  const lookup = get ? `
      lookup: Effect.fn(function* (props) {
        return yield* fetch${name}(props.id, props);
      }),
` : '';
  const observe = get ? `const record = yield* fetch${name}(id, props);
        if (!record) {
          return yield* fail(props.id
            ? 'No existing ${name} with the requested ID'
            : 'Pinned ${name} disappeared; review before recreating');
        }` : `// Apple has no GET endpoint for this record. Only the pinned ID is known.
        const record = { id, type: '${type}', observed: {} };`;
  return `${lookup}
      read: Effect.fn(function* ({ olds, output }) {
        const props = yield* resolveProps('${name}', olds);
        const id = output?.id ?? props.id;
        if (!id) return undefined;
        ${observe}
        return ${update || remove ? 'output ? record : Unowned(record)' : 'record'};
      }),`;
}

function diff(name, { get, update }) {
  if (!get && !update) return `
      diff: Effect.fn(function* (input) {
        if (!isResolved(input.news)) return;
        yield* validateInputs('${name}', input);
        if (input.output) return { action: 'noop' as const };
      }),`;
  const live = get ? `
        const current = ${update ? 'news.update || ' : ''}news.select ? yield* fetch${name}(output.id, news) : output;
        if (!current) return yield* fail('Pinned ${name} disappeared; review before recreating');` : '';
  const checks = [];
  if (get) checks.push('!isDeepStrictEqual(olds?.select, news.select)', '!isDeepStrictEqual(current.observed, output.observed)');
  if (update) checks.push(`needsPatch(news, olds, ${get ? 'current' : 'output'})`);
  return `
      diff: Effect.fn(function* (input) {
        if (!isResolved(input.news)) return;
        const { news, olds } = yield* validateInputs('${name}', input);
        const { output } = input;
        if (!output) return;${live}
        const changed = ${checks.join('\n          || ')};
        return { action: changed ? 'update' as const : 'noop' as const };
      }),`;
}

function creation(name, { create, update }) {
  if (!create) return `return yield* fail('Review and adopt the existing ${name} first');`;
  return `if (!news.create) return yield* fail('Review and adopt the existing ${name} first');
          if (olds) return yield* fail('Cannot safely repeat creation of ${name} without its Apple ID; check Apple first');
          const body = news.create;
          const created = yield* run(() => client.call('${create}', { body }));
          ${update ? `current = yield* observedState('${name}', news, created);
          // Flat declarations already sent all mutable fields in the POST.
          if (!('create' in input.news)) return current;` : `return yield* observedState('${name}', news, created);`}`;
}

function reconcile(name, binding, document) {
  const { get, create, update, type } = binding;
  const refresh = get ? `
        if (input.output && (news.select || olds?.select${update ? ' || news.update' : ''})) {
          current = yield* fetch${name}(input.output.id, news);
          if (!current) return yield* fail('Cannot refresh pinned ${name}');
        }` : '';
  // PATCH schemas differ: emit only the request sections Apple accepts.
  const fields = Object.keys(document?.properties.data.properties ?? {})
    .filter(key => key === 'attributes' || key === 'relationships');
  const included = document?.properties.included ? ', included' : '';
  const patch = update ? `
        if (news.update && needsPatch(news, olds, current)) {
          const { id } = current;
          const { ${fields.join(', ')}${included} } = news.update;
          const updated = yield* run(() => client.call('${update}', {
            path: { id },
            body: { data: { type: '${type}', id, ${fields.join(', ')} }${included} },
          }));
          return yield* observedState('${name}', news, updated, id);
        }` : '';
  return `
      reconcile: Effect.fn(function* (input) {
        const { news, olds } = yield* validateInputs('${name}', input);
        ${get || (create && update) ? 'let' : 'const'} current = input.output;
        if (!current) {
          ${creation(name, binding)}
        }${refresh}${patch}
        return current;
      }),`;
}

function deletion({ delete: remove, type }) {
  if (!remove) return `
      delete: Effect.fn(function* () {
        return yield* fail('Cannot delete ${type}; use retain');
      }),`;
  return `
      delete: Effect.fn(function* ({ output }) {
        if (output.type !== '${type}') return yield* fail('Cannot delete ${type}; use retain');
        yield* run(() => orMissing(client.call('${remove}', { path: { id: output.id } })));
      }),`;
}

export function instanceModule(name, binding, document) {
  const { get, create, update, delete: remove } = binding;
  const methods = Object.keys(binding).filter(key => key !== 'type').join(', ');
  const imports = [];
  if (get) imports.push("import { isDeepStrictEqual } from 'node:util';");
  if (update || remove) imports.push("import { Unowned } from 'alchemy/AdoptPolicy';");
  const helpers = ['type InstanceAttributes', 'type InstanceLookup', 'type InstanceProps'];
  if (get) helpers.push('type DocumentProps');
  if (get || create || update) helpers.push('observedState');
  if (get || remove) helpers.push('orMissing');
  if (update) helpers.push('needsPatch');
  helpers.push('resolveProps', 'validateInputs');
  return `${imports.join('\n')}
import { isResolved } from 'alchemy/Diff';
import * as Provider from 'alchemy/Provider';
import { Resource } from 'alchemy/Resource';
import { Effect } from 'effect';
import { AppleApi } from '../Credentials.js';
import {
  ${helpers.join(',\n  ')},
} from '../Instance.js';
import { fail, run } from '../lifecycle.js';
import type { Providers } from '../Providers.js';

export type ${name}Props = InstanceProps<'${name}'>;
export type ${name} = Resource<
  'AppStoreConnect.Resource.${name}', ${name}Props, InstanceAttributes<'${name}'>,
  never, Providers, InstanceLookup<'${name}'>
>;

/** Apple ${binding.type}: ${methods}. ${get ? 'Use .lookup({ id }) for read-only access.' : 'Apple exposes no direct read by ID.'} */
export const ${name} = Resource<${name}>('AppStoreConnect.Resource.${name}', {
  defaultRemovalPolicy: 'retain',
});

export const ${name}Provider = () => Provider.effect(
  ${name},
  Effect.gen(function* () {
    const client = yield* AppleApi;
${fetchRecord(name, binding)}
    return {
      stables: ['id'],
${read(name, binding)}
${diff(name, binding)}
${reconcile(name, binding, document)}
${deletion(binding)}
    } satisfies Provider.ProviderServiceInput<${name}>;
  }),
);
`;
}
