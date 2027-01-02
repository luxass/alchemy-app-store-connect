import { Effect, Stream } from "effect";

import { makeToken, type AppleCredentials } from "./client/Credentials.js";
import {
  AppleHttpError,
  AppleRequestError,
  AppleResponseError,
  AppleTransportError,
  type AppleClientError,
} from "./client/Errors.js";
import type { Operations } from "./generated/Operations.js";
import { routes, type Route } from "./generated/Routes.js";

export { AppleAuthenticationError, type AppleCredentials } from "./client/Credentials.js";
export * from "./client/Errors.js";
export type { Operations } from "./generated/Operations.js";
export type { Schemas } from "./generated/Schemas.js";

export type OperationId = keyof Operations;
export type RequestFor<K extends OperationId> = Operations[K]["input"];
export type ResponseFor<K extends OperationId> = Operations[K]["output"];

type CsvOperation = {
  [K in OperationId]: "text/csv" extends (typeof routes)[K][4][number] ? K : never;
}[OperationId];

type Collection = {
  [K in OperationId]: (typeof routes)[K][0] extends "GET"
    ? ResponseFor<K> extends { data: unknown[]; links: { next?: string } }
      ? K
      : never
    : never;
}[OperationId];

const origin = "https://api.appstoreconnect.apple.com";

function prepare(operation: OperationId, input: RequestFor<OperationId>, accept?: "text/csv") {
  return Effect.try({
    try: () => {
      if (!Object.hasOwn(routes, operation))
        throw new AppleRequestError({ message: "Unknown Apple operation" });
      const [method, path, required, hasBody, formats]: Route = routes[operation];
      const args: { path?: { id: string }; query?: object; body?: unknown } = input;
      const id = args.path?.id;
      if (path.includes("{id}") && (typeof id !== "string" || !id || id === "." || id === "..")) {
        throw new AppleRequestError({ message: operation + " requires path.id" });
      }
      const url = new URL(path.replace("{id}", encodeURIComponent(id ?? "")), origin);
      for (const [name, value] of Object.entries(args.query ?? {})) {
        if (value != null)
          url.searchParams.set(name, Array.isArray(value) ? value.join(",") : String(value));
      }
      for (const name of required) {
        if ((url.searchParams.get(name) ?? "") === "")
          throw new AppleRequestError({ message: operation + " requires query." + name });
      }
      if (hasBody !== (args.body != null) || (accept && !formats.includes(accept))) {
        throw new AppleRequestError({
          message: "Invalid body or response format for " + operation,
        });
      }
      return { method, url, body: JSON.stringify(args.body), format: accept ?? formats[0] };
    },
    catch: (error) =>
      error instanceof AppleRequestError
        ? error
        : new AppleRequestError({ message: "Invalid Apple request" }),
  });
}

async function decodeBody(response: Response, format: string) {
  if (format === "application/a-gzip") return new Uint8Array(await response.arrayBuffer());
  if (format === "text/csv") return response.text();
  const document: unknown = await response.json();
  if (document === null || typeof document !== "object" || Array.isArray(document)) {
    throw new AppleResponseError({ message: "Expected an Apple JSON document" });
  }
  return document;
}

const decode = (response: Response, format: string | undefined) =>
  Effect.tryPromise({
    try: async () => {
      if (!response.ok) {
        const document: unknown = await response.json().catch(() => null);
        throw new AppleHttpError({
          status: response.status,
          errors:
            document !== null &&
            typeof document === "object" &&
            "errors" in document &&
            Array.isArray(document.errors)
              ? (document.errors as AppleHttpError["errors"])
              : [],
        });
      }
      return format === undefined || format === "" || response.status === 204
        ? undefined
        : decodeBody(response, format);
    },
    catch: (error) =>
      error instanceof AppleHttpError || error instanceof AppleResponseError
        ? error
        : new AppleResponseError({ message: "Invalid App Store Connect response" }),
  });

export class AppleClient {
  readonly #token;
  readonly #fetch: typeof fetch;

  constructor(
    credentials: AppleCredentials | Effect.Effect<AppleCredentials>,
    fetcher: typeof fetch = fetch,
  ) {
    let token: ReturnType<typeof makeToken> | undefined;
    this.#token = Effect.isEffect(credentials)
      ? Effect.flatMap(credentials, (resolved) => (token ??= makeToken(resolved)))
      : makeToken(credentials);
    this.#fetch = fetcher;
  }

  #request(url: URL, method: string, format?: string, body?: string) {
    return this.#token.pipe(
      Effect.flatMap((token) =>
        Effect.tryPromise({
          try: (signal) => {
            const headers = new Headers({ Authorization: "Bearer " + token });
            if (format !== undefined && format !== "") headers.set("Accept", format);
            if (body !== undefined) headers.set("Content-Type", "application/json");
            return this.#fetch(url.href, { method, headers, body, signal, redirect: "error" });
          },
          catch: () => new AppleTransportError(),
        }),
      ),
      Effect.flatMap((response) => decode(response, format)),
    );
  }

  call<K extends OperationId>(
    operation: K,
    input: RequestFor<NoInfer<K>>,
  ): Effect.Effect<ResponseFor<K>, AppleClientError>;
  call<K extends CsvOperation>(
    operation: K,
    input: RequestFor<NoInfer<K>>,
    accept: "text/csv",
  ): Effect.Effect<string, AppleClientError>;
  call(operation: OperationId, input: RequestFor<OperationId>, accept?: "text/csv") {
    return prepare(operation, input, accept).pipe(
      Effect.flatMap(({ url, method, format, body }) => this.#request(url, method, format, body)),
    );
  }

  /** Stream whole documents so included records stay with the page that references them. */
  pages<K extends Collection>(
    operation: K,
    input: RequestFor<NoInfer<K>>,
  ): Stream.Stream<ResponseFor<K>, AppleClientError> {
    const start = prepare(operation, input);
    const request = (page: URL) => this.#request(page, "GET", "application/json");
    return Stream.unwrap(
      Effect.gen(function* () {
        const { url, method, format } = yield* start;
        if (method !== "GET" || format !== "application/json") {
          return yield* new AppleRequestError({ message: "Pagination requires a JSON collection" });
        }
        const seen = new Set<string>();
        return Stream.unfold<URL | undefined, ResponseFor<K>, AppleClientError, never>(
          url,
          Effect.fn(function* (current) {
            if (!current) return current;
            if (seen.has(current.href))
              return yield* new AppleResponseError({
                message: "App Store Connect pagination loop",
              });
            seen.add(current.href);
            const page = (yield* request(current)) as ResponseFor<K>;
            if (!Array.isArray(page?.data))
              return yield* new AppleResponseError({ message: "Invalid Apple collection" });
            const next = page.links?.next;
            if (next == null) return [page, undefined] as const;
            const link = typeof next === "string" ? URL.parse(next, current.href) : null;
            if (
              !link ||
              link.origin !== origin ||
              link.pathname !== url.pathname ||
              link.username ||
              link.password
            ) {
              return yield* new AppleResponseError({
                message: "Invalid App Store Connect pagination URL",
              });
            }
            link.hash = "";
            return [page, link] as const;
          }),
        );
      }),
    );
  }
}
