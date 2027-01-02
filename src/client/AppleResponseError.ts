import { Data } from "effect";

export class AppleResponseError extends Data.TaggedError("AppleResponseError")<{
  message: string;
}> {}
