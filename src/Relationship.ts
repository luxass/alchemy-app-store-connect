import type { Operations } from './operations.js';

type Verb = 'createToManyRelationship' | 'deleteToManyRelationship'
  | 'replaceToManyRelationship' | 'updateToOneRelationship';
type Mutation = Extract<keyof Operations, `${string}_${Verb}`>;
type Prefix<K> = K extends `${infer Name}_${Verb}` ? Name : never;
type Name = Prefix<Mutation>;
type Mode<K> = K extends `${string}_createToManyRelationship` ? 'add'
  : K extends `${string}_deleteToManyRelationship` ? 'remove' : 'replace';

export type Link = { type: string; id: string };
type Props = { id: string; mode: Mode<Mutation>; data: Link | Link[] };
export type ObservedRelationship<D extends Link[] | Link | null> = { id: string; observed: D };
export type WriteOnlyRelationship<P extends Props> = { id: string; writeOnly: P };
export type RelationshipState = ObservedRelationship<Link[] | Link | null> | WriteOnlyRelationship<Props>;

/** Each path accepts only the modes and linkage types in its Apple request schemas. */
export type RelationshipProps<N extends Name> = {
  [K in Extract<Mutation, `${N}_${Verb}`>]: {
    id: string;
    mode: Mode<K>;
    data: Operations[K]['input']['body']['data'];
  }
}[Extract<Mutation, `${N}_${Verb}`>];

export function checkRelationshipId(id: string) {
  if (typeof id !== 'string' || !id.trim() || id === '.' || id === '..') {
    throw new Error('Expected a non-empty Apple relationship ID');
  }
}

export function validateRelationship(name: Name, props: Props, output: RelationshipState | undefined,
  modes: Props['mode'][], many: boolean) {
  checkRelationshipId(props.id);
  if (output && output.id !== props.id) throw new Error(`Cannot change the parent of ${name}`);
  if (!modes.includes(props.mode) || Array.isArray(props.data) !== many) {
    throw new Error(`Invalid relationship mode or data for ${name}`);
  }
}

export function linkage<T extends string>({ type, id }: { type: T; id: string }) {
  checkRelationshipId(id);
  if (typeof type !== 'string' || !type.trim()) throw new Error('Expected an Apple linkage type');
  return { type, id };
}

const key = ({ type, id }: Link) => JSON.stringify([type, id]);

export function uniqueLinks<T extends string>(data: { type: T; id: string }[]) {
  const links = data.map(linkage);
  if (new Set(links.map(key)).size !== links.length) throw new Error('Duplicate relationship identifier');
  return links;
}

export function missingLinks<T extends Link>(requested: T[], known: Link[]) {
  const members = new Set(known.map(key));
  return requested.filter(item => !members.has(key(item)));
}

export function existingLinks<T extends Link>(requested: T[], observed: Link[]) {
  const members = new Set(observed.map(key));
  return requested.filter(item => members.has(key(item)));
}

export function sameRelationship(a: Props['data'] | null, b: Props['data'], mode: Props['mode']) {
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    if (mode === 'replace') return a.every((item, index) => key(item) === key(b[index]));
    return missingLinks(b, a).length === 0;
  }
  return a !== null && !Array.isArray(a) && !Array.isArray(b) && key(a) === key(b);
}
