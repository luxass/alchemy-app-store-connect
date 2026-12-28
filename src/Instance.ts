import { isDeepStrictEqual } from 'node:util';
import { Unowned } from 'alchemy/AdoptPolicy';
import { isResolved } from 'alchemy/Diff';
import { Effect } from 'effect';
import { catalog } from './catalog.js';
import { AppleHttpError, type AppleClient, type OperationId, type RequestFor } from './client.js';
import { normalizeProps, type NativeProps } from './native-inputs.js';
import type { Schemas } from './operations.js';
import { run } from './lifecycle.js';

type Catalog = typeof catalog;
type Name = keyof Catalog;
type Body<K> = K extends OperationId ? RequestFor<K> extends { body: infer B } ? B : never : never;
type Target<C> = C extends { create: infer Post }
  ? { create: Body<Post>; id?: never } | { id: string; create?: never }
  : { id: string; create?: never };
type Changes<C> = C extends { update: infer Patch }
  ? Body<Patch> extends { data: infer Data }
    ? { update?: Omit<Data, 'id' | 'type'> & Omit<Body<Patch>, 'data'> }
    : never
  : { update?: never };
type Attributes<K extends Name> = Schemas[K] extends { attributes?: infer A } ? A : {};
type Selection<K extends Name> = Catalog[K] extends { get: OperationId }
  ? { select?: Array<Exclude<keyof Attributes<K>, 'demoAccountPassword' | 'secret'>> }
  : { select?: never };
export type InstanceProps<K extends Name> = (Target<Catalog[K]> & Changes<Catalog[K]> | NativeProps<K>) & Selection<K>;

interface State {
  id: string;
  type: string;
  // Only remember fields the user manages, not arbitrary response attributes
  // such as profile contents, pre-signed upload URLs or review credentials.
  observed: Record<string, unknown>;
}

export type InstanceAttributes<K extends Name> = Omit<State, 'observed'> & { observed: Partial<Attributes<K>> };
export type InstanceLookup<K extends Name> = Catalog[K] extends { get: OperationId }
  ? { id: string } & Selection<K> : never;

type Binding = { type: string; get?: OperationId; create?: OperationId; update?: OperationId; delete?: OperationId };
type Props = ReturnType<typeof normalizeProps>;

// Flat declarations use the same field on POST and PATCH. Compare only the
// creation-only part for identity; explicit create documents stay immutable.
function initialization(raw: object, props: Props) {
  if (!props.create || 'create' in raw) return props.create;
  const { attributes, ...data } = props.create.data;
  return {
    ...props.create,
    data: { ...data, attributes: Object.fromEntries(Object.entries(attributes ?? {})
      .filter(([key]) => !Object.hasOwn(props.update?.attributes ?? {}, key))) },
  };
}

function state(binding: Binding, props: Props, response: unknown, expected?: string): State {
  const { data } = response as { data?: { id: string; type: string; attributes?: Record<string, unknown> } };
  if (!data || !data.id || typeof data.id !== 'string' || data.type !== binding.type || (expected && data.id !== expected)) {
    throw new Error(`Unexpected ${binding.type} record from Apple`);
  }
  const observed: Record<string, unknown> = {};
  for (const key of [...props.select ?? [], ...Object.keys(props.update?.attributes ?? {})]) {
    if (key !== 'demoAccountPassword' && key !== 'secret' && data.attributes && Object.hasOwn(data.attributes, key)) {
      observed[key] = data.attributes[key];
    }
  }
  return { type: data.type, id: data.id, observed };
}

// Creation and adoption are deliberately distinct. Never guess which Apple
// object to adopt from a display name, or silently move a logical ID.
type Inputs = { news: object; olds?: object; output?: State };

function validate(name: Name, input: Inputs) {
  const binding: Binding = catalog[name];
  const output = input.output;
  const news = normalizeProps(name, input.news);
  const olds = input.olds && normalizeProps(name, input.olds);
  const validId = typeof news.id === 'string' && news.id.trim() && news.id !== '.' && news.id !== '..';
  if (news.id !== undefined ? !validId || news.create !== undefined : !news.create || !binding.create) {
    throw new Error(`Supply exactly one supported target for ${binding.type}: id or create`);
  }
  if (news.create && news.create.data.type !== binding.type) throw new Error('Unexpected create data.type');
  if (news.update && !binding.update) throw new Error(`${binding.type} has no PATCH operation`);
  if (output && (output.type !== binding.type || (news.id && news.id !== output.id))) {
    throw new Error(`Cannot change the pinned ${binding.type} ID`);
  }
  if (input.olds && olds && (olds.id !== news.id || !isDeepStrictEqual(
    initialization(input.olds, olds), initialization(input.news, news),
  ))) {
    throw new Error('The id and creation-only fields are immutable. Use update for changes.');
  }
  return { news, olds, output };
}

function needsPatch(props: Props, olds: Props | undefined, output: State) {
  if (!props.update) return false;
  if (!isDeepStrictEqual(olds?.update, props.update)) return true;
  return Object.entries(props.update.attributes ?? {}).some(([key, value]) =>
    Object.hasOwn(output.observed, key) && !isDeepStrictEqual(output.observed[key], value));
}

export function instanceLifecycle(name: Name, client: AppleClient) {
  const binding: Binding = catalog[name];
  const { type, get, create, update, delete: remove } = binding;
  async function fetchRecord(id: string, props: Props) {
    if (!get) return { type, id, observed: {} };
    try {
      return state(binding, props, await client.call(get, { path: { id } }), id);
    } catch (error) {
      if (error instanceof AppleHttpError && error.status === 404) return undefined;
      throw error;
    }
  }

  return {
    stables: ['id' as const],
    lookup: get ? (props: { id: string; select?: string[] }) => run(() => fetchRecord(props.id, props)) : undefined,
    read: (input: { olds: object; output?: State }) => run(async () => {
      const output = input.output;
      const olds = normalizeProps(name, input.olds);
      const id = output?.id ?? olds.id;
      if (!id) return undefined;
      const record = await fetchRecord(id, olds);
      if (!record && olds.id) throw new Error(`No existing ${type} with the requested ID`);
      if (!record && output) throw new Error(`Pinned ${type} disappeared; review before recreating`);
      return record && !output && (update || remove) ? Unowned(record) : record;
    }),
    diff: (input: Inputs) => run(async () => {
      if (!isResolved(input.news)) return;
      const { news, olds, output } = validate(name, input);
      if (!output) return;
      // Alchemy may supply stored state instead of performing a refresh.
      const current = get && (news.update || news.select) ? await fetchRecord(output.id, news) : output;
      if (!current) throw new Error(`Pinned ${type} disappeared; review before recreating`);
      const changed = !isDeepStrictEqual(olds?.select, news.select)
        || !isDeepStrictEqual(current.observed, output.observed) || needsPatch(news, olds, current);
      return { action: changed ? 'update' as const : 'noop' as const };
    }),
    reconcile: (input: Inputs) => run(async () => {
      const { news, olds, output } = validate(name, input);
      let current: State | undefined = output;
      if (!current) {
        if (news.id) throw new Error(`Review and adopt the existing ${type} first`);
        if (!create) throw new Error(`Apple cannot create ${type}`);
        if (olds) throw new Error(`Cannot safely replay a ${type} create without its Apple ID; check Apple first`);
        current = state(binding, news, await client.call(create, { body: news.create } as RequestFor<typeof create>));
        if (!('create' in input.news)) return current;
      }
      if (get && output && (news.select || news.update || olds?.select)) {
        const live = await fetchRecord(current.id, news);
        if (!live) throw new Error(`Cannot refresh pinned ${type}`);
        current = live;
      }
      if (update && news.update && needsPatch(news, olds, current)) {
        const { attributes, relationships, included } = news.update;
        const id = current.id;
        const body = { data: { type, id, attributes, relationships }, included };
        return state(binding, news, await client.call(update, { path: { id }, body } as RequestFor<typeof update>), id);
      }
      return current;
    }),
    delete: ({ output }: { output: State }) => run(async () => {
      if (!remove || output.type !== type) throw new Error(`Cannot delete ${type}; use retain`);
      try {
        await client.call(remove, { path: { id: output.id } });
      } catch (error) {
        if (!(error instanceof AppleHttpError && error.status === 404)) throw error;
      }
    }),
  };
}
