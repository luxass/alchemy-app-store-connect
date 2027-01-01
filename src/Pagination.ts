import { Effect, Stream } from "effect";

import type { AppleClientError } from "./client.js";
import { fail } from "./ResourceState.js";

export function records<T>(pages: Stream.Stream<{ data: T[] }, AppleClientError>) {
  return Stream.runCollect(pages).pipe(Effect.map((pages) => pages.flatMap((page) => page.data)));
}

export function unique<T>(name: string, matches: T[]) {
  return matches.length > 1 ? fail("Ambiguous " + name + " match") : Effect.succeed(matches.at(0));
}
