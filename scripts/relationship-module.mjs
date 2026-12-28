const pascal = name => name.split('_').map(part => part[0].toUpperCase() + part.slice(1)).join('');
const indent = (source, spaces) => source.replaceAll('\n', '\n' + ' '.repeat(spaces));

function observation(binding) {
  const read = binding.list
    ? `const records = await client.list(\`${binding.path.replace('{id}', '${encodeURIComponent(id)}')}\`);
return { id, observed: records.map(linkage) };`
    : `const { data } = await client.call('${binding.read}', { path: { id } });
return { id, observed: data === null ? null : linkage(data) };`;
  return `function observe(client: AppleClient, id: string) {
  return run(async (): Promise<State> => {
    checkRelationshipId(id);
    ${indent(read, 4)}
  });
}

`;
}

function observedDiff(modes) {
  const comparisons = {
    add: 'missingLinks(data, observed).length > 0',
    remove: 'existingLinks(data, observed).length > 0',
    replace: '!sameRelationship(observed, data, mode)',
  };
  const changed = modes.map(mode => modes.length === 1 ? comparisons[mode]
    : `(mode === '${mode}' && ${comparisons[mode]})`).join('\n  || ');
  return `const { observed } = yield* observe(client, id);
const changed = ${changed};`;
}

function writeCall(operation) {
  return `yield* run(() => client.call('${operation}', {
  path: { id }, body: { data },
}));`;
}

function writeBranches(writes, branch) {
  const entries = Object.entries(writes);
  return entries.map(([mode, operation], index) => {
    const body = branch(mode, writeCall(operation));
    if (entries.length === 1) return body;
    const condition = index === entries.length - 1 ? '' : `if (mode === '${mode}') `;
    return `${condition}{
  ${indent(body, 2)}
}`;
  }).join(' else ');
}

function reconcileObserved(writes) {
  const branches = writeBranches(writes, (mode, call) => {
    if (mode === 'replace') return `const { data } = props;
if (sameRelationship(observed, data, mode)) return current;
${call}
return { id, observed: data };`;
    const add = mode === 'add';
    return `const data = ${add ? 'missingLinks' : 'existingLinks'}(props.data, observed);
if (!data.length) return current;
${call}
return { id, observed: ${add ? '[...observed, ...data]' : 'missingLinks(observed, data)'} };`;
  });
  return `const current = yield* observe(client, id);
const { observed } = current;
${branches}`;
}

function reconcileWriteOnly(writes) {
  if (writes.replace) return `const { data } = props;
if (!output || !sameRelationship(output.writeOnly.data, data, mode)) {
  ${indent(writeCall(writes.replace), 2)}
}
return { id, writeOnly: props };`;
  // Without a GET, only the previous request in the same mode proves membership intent.
  return `const known = output?.writeOnly.mode === mode ? output.writeOnly.data : [];
const data = missingLinks(props.data, known);
if (data.length) {
  ${indent(writeBranches(writes, (_, call) => call), 2)}
}
return { id, writeOnly: props };`;
}

export function relationshipModule(name, binding) {
  const symbol = pascal(name);
  const modes = Object.keys(binding.writes);
  const readable = !!(binding.list || binding.read);
  const { add, remove, replace } = binding.writes;
  const helpers = ['checkRelationshipId', 'validateRelationship', 'type RelationshipProps'];
  if (readable) helpers.push('type ObservedRelationship');
  else helpers.push('type WriteOnlyRelationship');
  if (binding.list) helpers.push('type Link');
  if (readable || !binding.many) helpers.push('linkage');
  if (binding.many) helpers.push('uniqueLinks');
  if (add || remove) helpers.push('missingLinks');
  if (readable && remove) helpers.push('existingLinks');
  if (!readable || replace) helpers.push('sameRelationship');

  const state = readable
    ? `ObservedRelationship<${binding.list ? 'Link[]' : `${symbol}Props['data'] | null`}>`
    : `WriteOnlyRelationship<${symbol}Props>`;
  const read = readable ? 'return yield* observe(client, olds.id);' : `return yield* checked(() => {
  checkRelationshipId(olds.id);
  return output;
});`;
  const diff = readable ? observedDiff(modes) : `const previous = output.writeOnly;
const changed = previous.mode !== mode || !sameRelationship(previous.data, data, mode);`;
  const reconcile = readable ? reconcileObserved(binding.writes) : reconcileWriteOnly(binding.writes);

  return `import { isResolved } from 'alchemy/Diff';
import * as Provider from 'alchemy/Provider';
import { Resource } from 'alchemy/Resource';
import { Effect } from 'effect';
import { AppleApi } from '../Credentials.js';
${readable ? "import type { AppleClient } from '../client.js';\n" : ''}import { checked, run, type AppleProviderError } from '../lifecycle.js';
import type { Providers } from '../Providers.js';
import {
  ${helpers.join(',\n  ')},
} from '../Relationship.js';

export type ${symbol}Props = RelationshipProps<'${name}'>;
type State = ${state};
export type ${symbol} = Resource<
  'AppStoreConnect.Relationship.${name}', ${symbol}Props, State, never, Providers
>;

/** ${binding.path} — ${modes.join(', ')}. Removal never unlinks records. */
export const ${symbol} = Resource<${symbol}>('AppStoreConnect.Relationship.${name}', {
  defaultRemovalPolicy: 'retain',
});

function validate(news: ${symbol}Props, output?: State) {
  return checked((): ${symbol}Props => {
    validateRelationship('${name}', news, output, ['${modes.join("', '")}'], ${binding.many});
    return { id: news.id, mode: news.mode, data: ${binding.many ? 'uniqueLinks' : 'linkage'}(news.data) };
  });
}

${readable ? observation(binding) : ''}export const ${symbol}Provider = () => Provider.effect(
  ${symbol}, Effect.map(AppleApi, client => ({
    read: Effect.fn(function* ({ olds${readable ? '' : ', output'} }) {
      ${indent(read, 6)}
    }),
    diff: Effect.fn(function* ({ news, output }) {
      if (!output || !isResolved(news)) return;
      const { ${readable ? 'id, ' : ''}mode, data } = yield* validate(news, output);
      ${indent(diff, 6)}
      return { action: changed ? 'update' as const : 'noop' as const };
    }),
    reconcile: Effect.fn(function* ({ news, output }): Effect.fn.Return<State, AppleProviderError> {
      const props = yield* validate(news, output);
      const { id, mode } = props;
      ${indent(reconcile, 6)}
    }),
    delete: Effect.fn(function* () {
      // Relinquish management without unlinking records, even with a policy override.
      return undefined;
    }),
  } satisfies Provider.ProviderServiceInput<${symbol}>)),
);
`;
}
