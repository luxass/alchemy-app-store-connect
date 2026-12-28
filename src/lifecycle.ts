import { Unowned } from 'alchemy/AdoptPolicy';
import { isResolved } from 'alchemy/Diff';
import { Data, Effect } from 'effect';
import type { AppleClient, AppleRecord } from './client.js';
import { bindings, type ResourceProps } from './generated.js';

// Keys used for initial discovery. After adoption or creation, follow the Apple
// ID instead, so renaming a group doesn't accidentally claim a different one.
const identities = {
  App: ['bundleId'],
  BundleId: ['identifier'],
  BundleIdCapability: ['capabilityType'],
  BetaGroup: ['name'],
  AppInfoLocalization: ['locale'],
  AppStoreVersion: ['platform', 'versionString'],
  AppStoreVersionLocalization: ['locale'],
  SubscriptionGroup: ['referenceName'],
  Subscription: ['productId'],
} satisfies { [K in keyof ResourceProps]: (keyof ResourceProps[K])[] };

type Binding = {
  type: string;
  relationship?: string;
  parent?: string;
  parentKey?: string;
  fields: readonly string[];
  required: readonly string[];
  writable: readonly string[];
  getById: boolean;
};

type AttributeKey<K extends keyof ResourceProps> = (typeof bindings)[K]['fields'][number]
  | (K extends 'App' ? 'bundleId' : never);

/** Apple may omit unset attributes in a response. Parent IDs are relationships. */
export type AppleAttributes<K extends keyof ResourceProps> = Omit<AppleState, 'attributes'> & {
  attributes: Partial<Pick<ResourceProps[K], AttributeKey<K> & keyof ResourceProps[K]>>;
};

export interface AppleState extends AppleRecord {
  parentId?: string;
}

export class AppleProviderError extends Data.TaggedError('AppleProviderError')<{ message: string }> {}

export function run<T>(operation: () => Promise<T>) {
  return Effect.tryPromise({
    try: operation,
    catch: error => new AppleProviderError({
      message: error instanceof Error ? error.message : 'App Store Connect operation failed',
    }),
  });
}

function segment(value: unknown): string {
  if (typeof value !== 'string' || !value.trim() || value === '.' || value === '..') {
    throw new Error('Expected a non-empty Apple resource ID');
  }
  return encodeURIComponent(value);
}

type ResourceClient = Pick<AppleClient, 'get' | 'list' | 'create' | 'update' | 'delete'>;

export function lifecycle(name: keyof ResourceProps, client: ResourceClient) {
  const binding: Binding = bindings[name];
  const { type, parent, parentKey, relationship, fields, writable } = binding;
  const collection = `/v1/${type}`;
  const keys: readonly string[] = identities[name];
  const item = (id: string) => `${collection}/${segment(id)}`;

  function parentId(props: object): string | undefined {
    if (!parentKey) return undefined;
    const id = Reflect.get(props, parentKey);
    segment(id);
    return id;
  }

  function state(record: AppleRecord, props: object, expectedId?: string): AppleState {
    segment(record.id);
    if (record.type !== type || (expectedId !== undefined && record.id !== expectedId)) {
      throw new Error(`Unexpected Apple resource returned for ${name}`);
    }
    const attributes = Object.fromEntries([...fields, ...keys]
      .filter(key => record.attributes[key] !== undefined)
      .map(key => [key, record.attributes[key]]));
    return { id: record.id, type, attributes, parentId: parentId(props) };
  }

  async function find(props: object, id?: string) {
    if (id && binding.getById) {
      const record = await client.get(item(id));
      return record && state(record, props, id);
    }
    for (const key of keys) {
      if (!Reflect.get(props, key)) throw new Error(`${name} requires ${key}`);
    }
    const path = parent
      ? `/v1/${parent}/${segment(parentId(props))}/${type}`
      : `${collection}?filter[${keys[0]}]=${encodeURIComponent(Reflect.get(props, keys[0]))}`;
    const matches = (await client.list(path)).filter(record => id ? record.id === id :
      keys.every(key => record.attributes[key] === Reflect.get(props, key)));
    if (matches.length > 1) throw new Error(`Ambiguous ${name} match; check ${keys.join(', ')}`);
    if (matches[0]) return state(matches[0], props, id);
  }

  function changes(props: object, output?: AppleState) {
    if (output && (output.type !== type || output.parentId !== parentId(props))) {
      throw new Error(`Cannot change the parent or type of ${name}`);
    }
    const attributes: Record<string, unknown> = {};
    for (const key of new Set([...fields, ...keys])) {
      const value = Reflect.get(props, key);
      if ((keys.includes(key) || binding.required.includes(key)) && (value == null || value === '')) {
        throw new Error(`${name} requires ${key}`);
      }
      if (value === undefined || value === output?.attributes[key]) continue;
      if (output && !writable.includes(key)) throw new Error(`Cannot change ${name}.${key}`);
      attributes[key] = value;
    }
    return attributes;
  }

  return {
    stables: ['id' as const],
    lookup: (props: object) => run(() => find(props)),
    read: ({ olds, output }: { olds: object; output?: AppleState }) => run(async () => {
      const live = await find(olds, output?.id);
      if (live) return output ? live : Unowned(live);
      // Do not rebind a missing pinned ID to a namesake on a later deploy.
      if (output && await find(olds)) throw new Error(`${name} now has a different Apple ID`);
    }),
    diff: ({ news, output }: { news: object; output?: AppleState }) => run(async () => {
      if (!output || !isResolved(news)) return;
      return Object.keys(changes(news, output)).length
        ? { action: 'update' as const } : { action: 'noop' as const };
    }),
    reconcile: ({ news, output }: { news: object; output?: AppleState }) => run(async () => {
      const attributes = changes(news, output);
      if (output) {
        if (!Object.keys(attributes).length) return output;
        const updated = await client.update(item(output.id), { type, id: output.id, attributes });
        return state(updated, news, output.id);
      }
      if (name === 'App') throw new Error('Create the app in App Store Connect, then adopt it');
      if (await find(news)) throw new Error(`${name} already exists; review the plan and adopt it`);
      const relationships = relationship && {
        [relationship]: { data: { type: parent, id: parentId(news) } },
      };
      return state(await client.create(collection, { type, attributes, relationships }), news);
    }),
    delete: ({ output }: { output: AppleState }) => run(async () => {
      if (name === 'App') throw new Error('Apple does not support deleting apps through this API');
      if (output.type !== type) throw new Error(`Expected ${type} state`);
      await client.delete(item(output.id));
    }),
  };
}
