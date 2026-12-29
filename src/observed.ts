import { Unowned } from 'alchemy/AdoptPolicy';
import { subsetDiffers } from 'alchemy/Util/equal';
import { Data, Effect, Stream } from 'effect';
import type { AppleClientError, AppleHttpError } from './client.js';

export class AppleResourceError extends Data.TaggedError('AppleResourceError')<{ message: string }> {}

export const fail = (message: string) => Effect.fail(new AppleResourceError({ message }));

export const missing = (error: AppleHttpError) => error.status === 404 ? Effect.void : Effect.fail(error);

export function records<T>(pages: Stream.Stream<{ data: T[] }, AppleClientError>) {
  return Stream.runCollect(pages).pipe(Effect.map(pages => pages.flatMap(page => page.data)));
}

// A missing linkage is meaningful only after reading an entire, consistent collection.
export const linkageIds = Effect.fn(function* (
  pages: Stream.Stream<{
    data: { id: string; type: string }[];
    links: { next?: string };
    meta?: { paging: { total?: number; nextCursor?: string } };
  }, AppleClientError>, type: string, label: string,
) {
  const ids = new Set<string>();
  let total: number | undefined;
  let complete = false;
  yield* Stream.runForEach(pages, Effect.fn(function* (page) {
    const paging = page.meta?.paging;
    total ??= paging?.total;
    if (!page.links || (paging?.nextCursor && !page.links.next) ||
      (paging?.total !== undefined && paging.total !== total)) {
      return yield* fail('Incomplete ' + label + ' list');
    }
    complete = !page.links.next;
    for (const ref of page.data) {
      if (ref?.type !== type || typeof ref.id !== 'string' || !ref.id || ids.has(ref.id)) {
        return yield* fail('Invalid or duplicate ' + label + ' linkage');
      }
      ids.add(ref.id);
    }
  }));
  if (!complete || (total !== undefined && total !== ids.size)) {
    return yield* fail('Incomplete ' + label + ' list');
  }
  return ids;
});

export function unique<T>(name: string, matches: T[]) {
  return matches.length > 1 ? fail('Ambiguous ' + name + ' match') : Effect.succeed(matches.at(0));
}

export function ownership<T extends object>(match: T | undefined, previous?: { id: string }) {
  if (!match) return Effect.undefined;
  if (previous) return fail('Resource now has a different Apple ID; check the previous deployment');
  return Effect.succeed(Unowned(match));
}

// State only needs the resource identity and observed attributes, not links or embedded relationships.
export function observed<T extends { id: string; type: string; attributes?: object }>(
  record: T, type: T['type'], expectedId?: string,
): Effect.Effect<Pick<T, 'id' | 'type' | 'attributes'>, AppleResourceError> {
  if (record?.type !== type || typeof record.id !== 'string' || !record.id ||
    (expectedId !== undefined && expectedId !== record.id)) {
    return fail('Unexpected Apple identity for ' + type);
  }
  return Effect.succeed({ id: record.id, type, attributes: record.attributes });
}

export function select<T extends object, K extends keyof T>(props: T, keys: readonly K[]): Pick<T, K> {
  const result = {} as Pick<T, K>;
  for (const key of keys) {
    if (props[key] !== undefined) result[key] = props[key];
  }
  return result;
}

export function changes<T extends object>(desired: T, current: object = {}): Partial<T> {
  const patch: Partial<T> = {};
  for (const key in desired) {
    if (Object.hasOwn(desired, key) && subsetDiffers(desired[key], Reflect.get(current, key))) {
      patch[key] = desired[key];
    }
  }
  return patch;
}
