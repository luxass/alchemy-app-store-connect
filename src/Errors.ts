import { Data } from "effect";

import type { AppleAuthenticationError } from "./Credentials.js";
import type { Schemas } from "./generated/Schemas.js";

export class AppleRequestError extends Data.TaggedError("AppleRequestError")<{
  message: string;
}> {}

export class AppleTransportError extends Data.TaggedError("AppleTransportError") {
  readonly message = "App Store Connect request failed";
}

export class AppleHttpError extends Data.TaggedError("AppleHttpError")<{
  status: number;
  errors: NonNullable<Schemas["ErrorResponse"]["errors"]>;
}> {
  get message() {
    return "App Store Connect returned HTTP " + this.status;
  }
}

export class AppleResponseError extends Data.TaggedError("AppleResponseError")<{
  message: string;
}> {}

export type AppleClientError =
  | AppleAuthenticationError
  | AppleRequestError
  | AppleTransportError
  | AppleHttpError
  | AppleResponseError;
