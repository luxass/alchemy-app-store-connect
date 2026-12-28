import type { catalog } from './catalog.js';
import { nativeFields } from './native-fields.js';
import type { Operations, Schemas } from './operations.js';

type Catalog = typeof catalog;
type Name = keyof Catalog;
type Body<Id extends keyof Operations> = Operations[Id]['input'] extends { body: infer B } ? B : never;
type Attributes<Data> = Data extends { attributes?: infer A } ? A : {};
type FlatBody<B> = B extends { data: infer Data }
  ? Attributes<Data> & Omit<Data, 'type' | 'id' | 'attributes'> & Omit<B, 'data'>
  : never;
type CreateFields<K extends Name, B> = FlatBody<B> | (
  (typeof nativeFields)[K] extends { parents: infer Parents }
    ? Omit<FlatBody<B>, 'relationships'> & { relationships?: never } & { [P in keyof Parents]: string }
    : never
);
type FlatTarget<K extends Name, C> =
  | (C extends { create: infer Post extends keyof Operations }
    ? { id?: never } & CreateFields<K, Body<Post>> : never)
  | ({ id: string } & (C extends { update: infer Patch extends keyof Operations }
    ? FlatBody<Body<Patch>> : {}));
type Selection<K extends Name> = Catalog[K] extends { get: string }
  ? { select?: Array<Exclude<keyof Attributes<Schemas[K]>, 'demoAccountPassword' | 'secret'>> }
  : { select?: never };

/** Flat Apple attributes, with JSON:API relationships and included records left intact. */
export type NativeProps<K extends keyof typeof catalog> = K extends Name
  ? FlatTarget<K, Catalog[K]> & Selection<K> & { create?: never; update?: never }
  : never;

type Fields = {
  type: string;
  create?: readonly string[];
  update?: readonly string[];
  parents?: Record<string, { key: string; type: string }>;
};
type DocumentProps = {
  id?: string;
  create?: { data: { type: string; attributes?: Record<string, unknown>; relationships?: object }; included?: unknown[] };
  update?: { attributes?: Record<string, unknown>; relationships?: object; included?: unknown[] };
  select?: string[];
};

/** Normalize resolved provider inputs. Explicit JSON:API documents already have the provider shape. */
export function normalizeProps(name: Name, props: object): DocumentProps {
  const { id, create, update, select, relationships, included, ...rest } = props as DocumentProps & {
    relationships?: object; included?: unknown[]; [key: string]: unknown;
  };
  const fields: Fields = nativeFields[name];
  let links = relationships;
  if (id === undefined && fields.parents && Object.keys(fields.parents).some(key => rest[key] !== undefined)) {
    if (relationships) throw new Error('Supply parent IDs or relationships, not both');
    links = Object.fromEntries(Object.entries(fields.parents).map(([prop, { key, type }]) => {
      const parentId = rest[prop];
      if (typeof parentId !== 'string' || !parentId.trim()) throw new Error(`Expected ${name}.${prop}`);
      delete rest[prop];
      return [key, { data: { type, id: parentId } }];
    }));
  }
  const entries = Object.entries(rest).filter(([, value]) => value !== undefined);
  const hasChanges = entries.length > 0 || links !== undefined || included !== undefined;
  if (create !== undefined || update !== undefined) {
    if (hasChanges) throw new Error(`Cannot mix flat ${name} fields with create or update documents`);
    return props;
  }
  if (id !== undefined && !hasChanges) return props;

  const allowed = id === undefined ? fields.create : fields.update;
  for (const [key] of entries) {
    if (!allowed?.includes(key)) throw new Error(`Unsupported ${name} ${id === undefined ? 'create' : 'update'} attribute: ${key}`);
  }
  const data = {
    ...(entries.length && { attributes: Object.fromEntries(entries) }),
    ...(links !== undefined && { relationships: links }),
  };
  const extra = included === undefined ? {} : { included };
  const selection = select === undefined ? {} : { select };
  if (id !== undefined) {
    return { id, update: { ...data, ...extra }, ...selection };
  }
  if (!fields.create) throw new Error(`Cannot create ${name} without an Apple create operation`);
  const writable = entries.filter(([key]) => fields.update?.includes(key));
  return {
    create: { data: { type: fields.type, ...data }, ...extra },
    ...(writable.length && { update: { attributes: Object.fromEntries(writable) } }),
    ...selection,
  };
}
