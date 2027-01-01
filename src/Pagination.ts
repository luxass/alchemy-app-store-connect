import { Effect, Stream } from "effect";

import type { AppleClientError } from "./client.js";
import { fail } from "./ResourceState.js";

export function records<T>(pages: Stream.Stream<{ data: T[] }, AppleClientError>) {
  return Stream.runCollect(pages).pipe(Effect.map((pages) => pages.flatMap((page) => page.data)));
}

// A missing linkage is meaningful only after reading an entire, consistent collection.
export const linkageIds = Effect.fn(function* (
  pages: Stream.Stream<
    {
      data: { id: string; type: string }[];
      links: { next?: string };
      meta?: { paging: { total?: number; nextCursor?: string } };
    },
    AppleClientError
  >,
  type: string,
  label: string,
) {
  const ids = new Set<string>();
  let total: number | undefined;
  let complete = false;
  yield* Stream.runForEach(
    pages,
    Effect.fn(function* (page) {
      const paging = page.meta?.paging;
      total ??= paging?.total;
      if (
        !page.links ||
        (paging?.nextCursor && !page.links.next) ||
        (paging?.total !== undefined && paging.total !== total)
      ) {
        return yield* fail("Incomplete " + label + " list");
      }
      complete = !page.links.next;
      for (const ref of page.data) {
        if (ref?.type !== type || typeof ref.id !== "string" || !ref.id || ids.has(ref.id)) {
          return yield* fail("Invalid or duplicate " + label + " linkage");
        }
        ids.add(ref.id);
      }
      return undefined;
    }),
  );
  if (!complete || (total !== undefined && total !== ids.size)) {
    return yield* fail("Incomplete " + label + " list");
  }
  return ids;
});

export function unique<T>(name: string, matches: T[]) {
  return matches.length > 1 ? fail("Ambiguous " + name + " match") : Effect.succeed(matches.at(0));
}
