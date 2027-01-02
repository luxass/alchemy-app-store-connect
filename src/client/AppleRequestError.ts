import { Data } from "effect";

export class AppleRequestError extends Data.TaggedError("AppleRequestError")<{
  message: string;
}> {}
