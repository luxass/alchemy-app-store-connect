import { Data } from "effect";

export class AppleTransportError extends Data.TaggedError("AppleTransportError") {
  readonly message = "App Store Connect request failed";
}
