import { subsetDiffers } from "alchemy/Util/equal";
import { Data, Effect } from "effect";

import type { AppleHttpError } from "./client.js";

export class AppleResourceError extends Data.TaggedError("AppleResourceError")<{
  message: string;
}> {}

export const fail = (message: string) => Effect.fail(new AppleResourceError({ message }));

export const missing = (error: AppleHttpError) =>
  error.status === 404 ? Effect.void : Effect.fail(error);

export function validateIdentity(
  record: { id: string; type: string },
  type: string,
  expectedId?: string,
) {
  if (
    record?.type !== type ||
    typeof record.id !== "string" ||
    !record.id ||
    (expectedId !== undefined && expectedId !== record.id)
  ) {
    return fail("Unexpected Apple identity for " + type);
  }
  return Effect.void;
}

export function select<T extends object, K extends keyof T>(
  props: T,
  keys: readonly K[],
): Pick<T, K> {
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
