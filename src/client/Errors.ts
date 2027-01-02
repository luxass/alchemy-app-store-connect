import { Data } from "effect";

import type { Schemas } from "../generated/Schemas.js";
import { AppleRequestError } from "./AppleRequestError.js";
import { AppleResponseError } from "./AppleResponseError.js";
import { AppleTransportError } from "./AppleTransportError.js";
import type { AppleAuthenticationError } from "./Credentials.js";

export { AppleRequestError, AppleResponseError, AppleTransportError };

export class AppleHttpError extends Data.TaggedError("AppleHttpError")<{
  status: number;
  errors: NonNullable<Schemas["ErrorResponse"]["errors"]>;
}> {
  get message() {
    const message = "App Store Connect returned HTTP " + this.status;
    // Apple can echo request data in title and detail. Only log a machine-readable code.
    const code = this.errors[0]?.code;
    return typeof code === "string" &&
      /^[A-Z][A-Z_]{1,48}_ERROR(?:\.[A-Z0-9_]{1,48}){0,6}$/u.test(code)
      ? `${message} (${code})`
      : message;
  }
}

export type AppleClientError =
  | AppleAuthenticationError
  | AppleRequestError
  | AppleTransportError
  | AppleHttpError
  | AppleResponseError;
