import { isResolved } from 'alchemy/Diff';
import type { ProviderService } from 'alchemy/Provider';
import { Resource, type ResourceClass } from 'alchemy/Resource';
import { Effect } from 'effect';
import { run } from './lifecycle.js';
import type { AppleClient } from './client.js';
import type { Providers } from './index.js';
import type { Operations } from './operations.js';
import { routes } from './routes.js';

type Verb = 'createToManyRelationship' | 'deleteToManyRelationship'
  | 'replaceToManyRelationship' | 'updateToOneRelationship';
type Mutation = Extract<keyof Operations, `${string}_${Verb}`>;
type Prefix<K> = K extends `${infer Name}_${Verb}` ? Name : never;
type Name = Prefix<Mutation>;
type Mode<K> = K extends `${string}_createToManyRelationship` ? 'add'
  : K extends `${string}_deleteToManyRelationship` ? 'remove' : 'replace';

type Link = { type: string; id: string };
type Props = { id: string; mode: Mode<Mutation>; data: Link | Link[] };
type State = { id: string; observed: Link[] | Link | null } | { id: string; writeOnly: Props };

type Relationship<N extends Name, P extends Props> = Resource<
  `AppStoreConnect.Relationship.${N}`, P, State, never, Providers
>;

/** Each path accepts only the modes and linkage types in its Apple request schemas. */
export type RelationshipProps<N extends Name> = {
  [K in Extract<Mutation, `${N}_${Verb}`>]: {
    id: string;
    mode: Mode<K>;
    data: Operations[K]['input']['body']['data'];
  }
}[Extract<Mutation, `${N}_${Verb}`>];

type RouteGroup = {
  name: Name;
  path: string;
  many: boolean;
  read?: Extract<keyof Operations, `${string}_getToOneRelationship`>;
  list?: boolean;
  writes: Partial<Record<Props['mode'], Mutation>>;
};

function relationshipRoutes() {
  const groups = new Map<string, RouteGroup>();
  for (const [operation, [method, path]] of Object.entries(routes)) {
    if (!path.includes('/relationships/')) continue;
    const name = operation.slice(0, operation.lastIndexOf('_')) as Name;
    const many = operation.endsWith('ToManyRelationship');
    const group: RouteGroup = groups.get(path) ?? { name, path, many, writes: {} };
    groups.set(path, group);
    if (method === 'GET') {
      if (many) group.list = true;
      else group.read = operation as RouteGroup['read'];
    } else if (method === 'POST' || method === 'DELETE' || method === 'PATCH') {
      const mode = method === 'POST' ? 'add' : method === 'DELETE' ? 'remove' : 'replace';
      group.writes[mode] = operation as Mutation;
    }
  }
  return [...groups.values()].filter(group => Object.keys(group.writes).length);
}

const groups = relationshipRoutes();

/**
 * `replace` sets the entire relationship, preserving array order. `add` and
 * `remove` enforce membership only for the supplied identifiers.
 */
export const Relationships = Object.fromEntries(groups.map(({ name }) => [name,
  Resource<Relationship<Name, Props>>(`AppStoreConnect.Relationship.${name}`, {
    defaultRemovalPolicy: 'retain',
  }),
])) as { [N in Name]: ResourceClass<Relationship<N, RelationshipProps<N>>> };

function checkId(id: string) {
  if (typeof id !== 'string' || !id.trim() || id === '.' || id === '..') {
    throw new Error('Expected a non-empty Apple relationship ID');
  }
}

function linkage({ type, id }: Link): Link {
  checkId(id);
  if (typeof type !== 'string' || !type.trim()) throw new Error('Expected an Apple linkage type');
  return { type, id };
}

const key = ({ type, id }: Link) => JSON.stringify([type, id]);

function validate(group: RouteGroup, props: Props, output?: State): Props {
  const { id, mode, data } = props;
  checkId(id);
  if (output && output.id !== id) throw new Error(`Cannot change the parent of ${group.name}`);
  if (typeof mode !== 'string' || !Object.hasOwn(group.writes, mode) || Array.isArray(data) !== group.many) {
    throw new Error(`Invalid relationship mode or data for ${group.name}`);
  }
  if (!Array.isArray(data)) return { id, mode, data: linkage(data) };
  const links = data.map(linkage);
  if (new Set(links.map(key)).size !== links.length) throw new Error('Duplicate relationship identifier');
  return { id, mode, data: links };
}

function same(a: Props['data'] | null, b: Props['data'], mode: Props['mode']) {
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    if (mode === 'replace') return a.every((item, index) => key(item) === key(b[index]));
    const members = new Set(a.map(key));
    return b.every(item => members.has(key(item)));
  }
  return a !== null && !Array.isArray(a) && !Array.isArray(b) && key(a) === key(b);
}

// Only an explicit replacement may send the whole array. For write-only
// membership, the previous request proves nothing about IDs it didn't name.
function pending({ mode, data }: Props, state?: State) {
  let previous: Props['data'] | null | undefined;
  if (state && 'observed' in state) previous = state.observed;
  else if (state?.writeOnly.mode === mode) previous = state.writeOnly.data;
  if (mode === 'replace' || !Array.isArray(data)) {
    return previous !== undefined && same(previous, data, mode) ? undefined : data;
  }
  const known = new Set(Array.isArray(previous) ? previous.map(key) : []);
  const removeExisting = mode === 'remove' && state !== undefined && 'observed' in state;
  const delta = data.filter(item => known.has(key(item)) === removeExisting);
  return delta.length ? delta : undefined;
}

function relationshipProvider(group: RouteGroup, client: AppleClient) {
  async function read(id: string, output?: State): Promise<State | undefined> {
    checkId(id);
    if (group.list) {
      const records = await client.list(group.path.replace('{id}', encodeURIComponent(id)));
      return { id, observed: records.map(linkage) };
    }
    if (group.read) {
      const { data } = await client.call(group.read, { path: { id } });
      return { id, observed: data === null ? null : linkage(data) };
    }
    return output;
  }

  return {
    list: () => Effect.succeed([]),
    read: ({ olds, output }) => run(() => read(olds.id, output)),
    diff: ({ news, output }) => run(async () => {
      if (!output || !isResolved(news)) return;
      const props = validate(group, news, output);
      // Alchemy may pass stored attributes to diff without calling read first.
      const current = await read(props.id, output);
      const changed = current && 'writeOnly' in current
        ? props.mode !== current.writeOnly.mode || !same(current.writeOnly.data, props.data, props.mode)
        : pending(props, current) !== undefined;
      return { action: changed ? 'update' as const : 'noop' as const };
    }),
    reconcile: ({ news, output }) => run(async (): Promise<State> => {
      const props = validate(group, news, output);
      const { id, mode } = props;
      const current = await read(id, output);
      const data = pending(props, current);
      if (data !== undefined) {
        await client.call(group.writes[mode]!, {
          path: { id }, body: { data },
        } as Operations[Mutation]['input']);
      }
      if (!current || 'writeOnly' in current) return { id, writeOnly: props };
      if (!data) return current;
      if (mode === 'replace') return { id, observed: data };
      const existing = current.observed as Link[];
      const delta = data as Link[];
      if (mode === 'add') return { id, observed: [...existing, ...delta] };
      const removed = new Set(delta.map(key));
      return { id, observed: existing.filter(item => !removed.has(key(item))) };
    }),
    // Stack removal relinquishes management, even with a removal policy override.
    delete: () => Effect.void,
  } satisfies ProviderService<Relationship<Name, Props>>;
}

export function relationshipProviders(client: AppleClient): Record<string, ProviderService> {
  return Object.fromEntries(groups.map(group => [
    Relationships[group.name].Type, relationshipProvider(group, client),
  ]));
}
