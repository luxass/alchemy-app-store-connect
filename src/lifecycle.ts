import { Unowned } from 'alchemy/AdoptPolicy';
import { Data, Effect } from 'effect';
import type { AppleRecord, Schemas } from './client.js';
import { bindings, type ResourceProps } from './generated.js';

type AttributeKey<K extends keyof ResourceProps> = (typeof bindings)[K]['fields'][number]
  | (K extends 'App' ? 'bundleId' : never);

/** Apple may omit unset attributes in a response. Parent IDs are relationships. */
export type AppleAttributes<K extends keyof ResourceProps> = Omit<AppleState, 'attributes'> & {
  attributes: K extends 'BundleId'
    ? Pick<NonNullable<Schemas['BundleId']['attributes']>, 'identifier' | 'name' | 'platform'>
    : Partial<Pick<ResourceProps[K], AttributeKey<K> & keyof ResourceProps[K]>>;
};

export interface AppleState extends AppleRecord {
  parentId?: string;
}

export class AppleProviderError extends Data.TaggedError('AppleProviderError')<{ message: string }> {}

export function fail(message: string) {
  return Effect.fail(new AppleProviderError({ message }));
}

function providerError(error: unknown) {
  return new AppleProviderError({
    message: error instanceof Error ? error.message : 'App Store Connect operation failed',
  });
}

export function checked<T>(operation: () => T) {
  return Effect.try({ try: operation, catch: providerError });
}

export function run<T>(operation: () => Promise<T>) {
  return Effect.tryPromise({ try: operation, catch: providerError });
}

export function segment(value: unknown): string {
  if (typeof value !== 'string' || !value.trim() || value === '.' || value === '..') {
    throw new Error('Expected a non-empty Apple resource ID');
  }
  return encodeURIComponent(value);
}

function parentId(name: keyof ResourceProps, props: object): string | undefined {
  const binding = bindings[name];
  if (!('parentKey' in binding)) return undefined;
  const id = Reflect.get(props, binding.parentKey);
  segment(id);
  return id;
}

// Apple's app schema omits the read-only bundle identifier from writable fields.
function fields(name: keyof ResourceProps): readonly string[] {
  return name === 'App' ? [...bindings.App.fields, 'bundleId'] : bindings[name].fields;
}

export function project<K extends keyof ResourceProps>(
  name: K, record: AppleRecord, props: Partial<ResourceProps[K]>, expectedId?: string,
): Effect.Effect<AppleAttributes<K>, AppleProviderError> {
  return Effect.try({
    try: () => {
      segment(record.id);
      const { type } = bindings[name];
      if (record.type !== type || (expectedId !== undefined && record.id !== expectedId)) {
        throw new Error(`Unexpected Apple resource returned for ${name}`);
      }
      const attributes = Object.fromEntries(fields(name)
        .filter(key => record.attributes[key] !== undefined)
        .map(key => [key, record.attributes[key]])) as AppleAttributes<K>['attributes'];
      return { id: record.id, type, attributes, parentId: parentId(name, props) };
    },
    catch: providerError,
  });
}

export function uniqueMatch<K extends keyof ResourceProps>(
  name: K, keys: string, matches: AppleRecord[], props: Partial<ResourceProps[K]>, expectedId?: string,
) {
  if (matches.length > 1) return fail(`Ambiguous ${name} match; check ${keys}`);
  return matches[0] ? project(name, matches[0], props, expectedId) : Effect.succeed(undefined);
}

/** Never rebind a missing pinned ID to a namesake on a later deploy. */
export function ownership<T extends AppleState>(name: keyof ResourceProps, match?: T, output?: AppleState) {
  if (match && output) return fail(`${name} now has a different Apple ID`);
  return Effect.succeed(match && Unowned(match));
}

export function changes<K extends keyof ResourceProps>(name: K, props: ResourceProps[K], output?: AppleState) {
  return Effect.try({
    try: () => {
      const { type, required, writable } = bindings[name];
      if (output && (output.type !== type || output.parentId !== parentId(name, props))) {
        throw new Error(`Cannot change the parent or type of ${name}`);
      }
      const attributes: Record<string, unknown> = {};
      for (const key of fields(name)) {
        const value = Reflect.get(props, key);
        if ((key === 'bundleId' || required.some(field => field === key)) && (value == null || value === '')) {
          throw new Error(`${name} requires ${key}`);
        }
        if (value === undefined || value === output?.attributes[key]) continue;
        if (output && !writable.some(field => field === key)) throw new Error(`Cannot change ${name}.${key}`);
        attributes[key] = value;
      }
      return attributes;
    },
    catch: providerError,
  });
}
