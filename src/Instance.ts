import { isDeepStrictEqual } from 'node:util';
import { catalog } from './catalog.js';
import { AppleHttpError, type OperationId, type RequestFor } from './client.js';
import { normalizeProps, type NativeProps } from './native-inputs.js';
import type { Schemas } from './operations.js';
import { checked } from './lifecycle.js';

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

export type DocumentProps = ReturnType<typeof normalizeProps>;
type Resolved<K extends Name> = DocumentProps & Target<Catalog[K]> & Changes<Catalog[K]>;

/** Only an Apple 404 denotes a missing object. Permission and transport errors must propagate. */
export async function orMissing<T>(request: Promise<T>) {
  try {
    return await request;
  } catch (error) {
    if (error instanceof AppleHttpError && error.status === 404) return undefined;
    throw error;
  }
}

export const resolveProps = (name: Name, props: object) => checked(() => normalizeProps(name, props));

// Flat declarations use the same field on POST and PATCH. Compare only the
// creation-only part for identity; explicit create documents stay immutable.
function initialization(raw: object, props: DocumentProps) {
  if (!props.create || 'create' in raw) return props.create;
  const { attributes, ...data } = props.create.data;
  return {
    ...props.create,
    data: { ...data, attributes: Object.fromEntries(Object.entries(attributes ?? {})
      .filter(([key]) => !Object.hasOwn(props.update?.attributes ?? {}, key))) },
  };
}

/** Keep only declared attributes and check the response against the pinned identity. */
export function observedState<K extends Name>(
  name: K, props: DocumentProps, response: { data: Schemas[K] }, expected?: string,
) {
  return checked((): InstanceAttributes<K> => {
    const { data } = response;
    if (!data?.id || typeof data.id !== 'string' || data.type !== catalog[name].type || (expected && data.id !== expected)) {
      throw new Error(`Unexpected ${catalog[name].type} record from Apple`);
    }
    const attributes: Record<string, unknown> | undefined = 'attributes' in data ? data.attributes : undefined;
    const observed: Record<string, unknown> = {};
    for (const key of [...props.select ?? [], ...Object.keys(props.update?.attributes ?? {})]) {
      if (key !== 'demoAccountPassword' && key !== 'secret' && attributes && Object.hasOwn(attributes, key)) {
        observed[key] = attributes[key];
      }
    }
    return { type: data.type, id: data.id, observed: observed as Partial<Attributes<K>> };
  });
}

// Creation and adoption are deliberately distinct. Never guess which Apple
// object to adopt from a display name, or silently move a logical ID.
type Inputs = { news: object; olds?: object; output?: State };

export function validateInputs<K extends Name>(name: K, input: Inputs) {
  return checked(() => validate(name, input));
}

function validate<K extends Name>(name: K, input: Inputs) {
  const binding = catalog[name];
  const output = input.output;
  const news = normalizeProps(name, input.news);
  const olds = input.olds && normalizeProps(name, input.olds);
  const validId = typeof news.id === 'string' && news.id.trim() && news.id !== '.' && news.id !== '..';
  if (news.id !== undefined ? !validId || news.create !== undefined : !news.create || !('create' in binding)) {
    throw new Error(`Supply exactly one supported target for ${binding.type}: id or create`);
  }
  if (news.create && news.create.data.type !== binding.type) throw new Error('Unexpected create data.type');
  if (news.update && !('update' in binding)) throw new Error(`${binding.type} has no PATCH operation`);
  if (output && (output.type !== binding.type || (news.id && news.id !== output.id))) {
    throw new Error(`Cannot change the pinned ${binding.type} ID`);
  }
  if (input.olds && olds && (olds.id !== news.id || !isDeepStrictEqual(
    initialization(input.olds, olds), initialization(input.news, news),
  ))) {
    throw new Error('The id and creation-only fields are immutable. Use update for changes.');
  }
  // normalizeProps converts the two typed input forms to the same API document.
  return { news: news as Resolved<K>, olds };
}

export function needsPatch(props: DocumentProps, olds: DocumentProps | undefined, output: State) {
  if (!props.update) return false;
  if (!isDeepStrictEqual(olds?.update, props.update)) return true;
  return Object.entries(props.update.attributes ?? {}).some(([key, value]) =>
    Object.hasOwn(output.observed, key) && !isDeepStrictEqual(output.observed[key], value));
}
