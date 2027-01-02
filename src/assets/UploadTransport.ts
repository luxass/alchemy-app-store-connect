import { createHash, type Hash } from "node:crypto";
import type { FileHandle } from "node:fs/promises";

import { Data, Effect } from "effect";

import type { Schemas } from "../client.js";

export class AssetUploadError extends Data.TaggedError("AssetUploadError")<{ message: string }> {}

type Operation = Schemas["UploadOperation"];
const chunkSize = 128 * 1024;

function uploadHeaders(operation: Operation, offset: number, length: number, size: number) {
  const headers = new Headers();
  const supplied = operation.requestHeaders;
  if (supplied !== undefined && !Array.isArray(supplied)) {
    throw new AssetUploadError({ message: "Invalid Apple upload headers" });
  }
  // Allow only upload metadata. Never forward credentials, connection controls or method overrides.
  for (const header of supplied ?? []) {
    const name = header?.name?.toLowerCase();
    const value = header?.value;
    if (
      name == null ||
      name === "" ||
      typeof value !== "string" ||
      !/^[ -~]+$/u.test(value) ||
      value.trim() !== value ||
      headers.has(name)
    ) {
      throw new AssetUploadError({ message: "Invalid or duplicate Apple upload header" });
    }
    if (
      name !== "content-type" &&
      name !== "content-md5" &&
      !(name === "content-length" && value === String(length)) &&
      !(name === "content-range" && value === `bytes ${offset}-${offset + length - 1}/${size}`)
    ) {
      throw new AssetUploadError({ message: "Unsupported or conflicting Apple upload header" });
    }
    headers.set(name, value);
  }
  headers.set("content-length", String(length));
  return headers;
}

function uploadUrl({ method, url }: Operation) {
  const target = typeof url === "string" ? URL.parse(url) : null;
  if (
    method !== "PUT" ||
    !target ||
    target.protocol !== "https:" ||
    target.port ||
    target.username ||
    target.password ||
    target.hash ||
    !/^store-\d+\.blobstore\.apple\.com$/u.test(target.hostname)
  ) {
    throw new AssetUploadError({ message: "Expected an HTTPS PUT to an Apple asset upload host" });
  }
  return target.href;
}

function uploadPlan(size: number, operations: readonly Operation[] | undefined) {
  if (
    !Number.isSafeInteger(size) ||
    size <= 0 ||
    !Array.isArray(operations) ||
    operations.length === 0
  ) {
    throw new AssetUploadError({ message: "Expected a nonempty file and Apple upload operations" });
  }
  const parts = operations
    .map((operation: Operation) => {
      const { offset, length } = operation;
      if (
        typeof offset !== "number" ||
        typeof length !== "number" ||
        !Number.isSafeInteger(offset) ||
        !Number.isSafeInteger(length) ||
        offset < 0 ||
        length <= 0 ||
        length > size - offset
      ) {
        throw new AssetUploadError({ message: "Invalid Apple upload byte range" });
      }
      return {
        offset,
        length,
        url: uploadUrl(operation),
        headers: uploadHeaders(operation, offset, length, size),
      };
    })
    .toSorted((a, b) => a.offset - b.offset);
  let next = 0;
  for (const part of parts) {
    if (part.offset !== next)
      throw new AssetUploadError({ message: "Gap or overlap in Apple upload ranges" });
    next += part.length;
  }
  if (next !== size)
    throw new AssetUploadError({ message: "Apple upload ranges do not cover the entire file" });
  return parts;
}

function checkRangeResponse(response: Response, sent: number, length: number) {
  if (!response.ok)
    throw new AssetUploadError({ message: `Apple asset upload returned HTTP ${response.status}` });
  if (sent !== length)
    throw new AssetUploadError({ message: "Apple responded before the full asset range was sent" });
}

async function putRange(
  file: FileHandle,
  part: ReturnType<typeof uploadPlan>[number],
  hash: Hash,
  signal: AbortSignal,
) {
  const { offset, length, headers, url } = part;
  const controller = new AbortController();
  const abort = AbortSignal.any([signal, controller.signal, AbortSignal.timeout(15 * 60_000)]);
  let sent = 0;
  const body = new ReadableStream<Uint8Array>(
    {
      async pull(stream) {
        abort.throwIfAborted();
        const buffer = new Uint8Array(Math.min(chunkSize, length - sent));
        const { bytesRead } = await file.read(buffer, 0, buffer.length, offset + sent);
        abort.throwIfAborted();
        if (!bytesRead) throw new AssetUploadError({ message: "Unexpected end of asset file" });
        const chunk = buffer.subarray(0, bytesRead);
        hash.update(chunk);
        stream.enqueue(chunk);
        sent += bytesRead;
        if (sent === length) stream.close();
      },
    },
    { highWaterMark: 0 },
  );
  const init = {
    method: "PUT",
    body,
    headers,
    signal: abort,
    duplex: "half",
    redirect: "error",
    credentials: "omit",
    referrerPolicy: "no-referrer",
  } as const;
  try {
    const response = await fetch(url, init);
    await response.body?.cancel();
    checkRangeResponse(response, sent, length);
  } finally {
    controller.abort();
  }
}

/**
 * Validate the entire reservation before sending bytes. Stream in file order so the MD5
 * required by Apple covers the actual upload, not a second file read. The caller owns the handle.
 */
export function transferAsset(
  file: FileHandle,
  size: number,
  operations: readonly Schemas["UploadOperation"][] | undefined,
): Effect.Effect<string, AssetUploadError> {
  return Effect.tryPromise({
    try: async (signal) => {
      const parts = uploadPlan(size, operations);
      const stat = await file.stat();
      if (!stat.isFile() || stat.size !== size)
        throw new AssetUploadError({ message: "Asset file does not match the reservation size" });
      const hash = createHash("md5");
      for (const part of parts) {
        signal.throwIfAborted();
        await putRange(file, part, hash, signal);
      }
      return hash.digest("hex");
    },
    // Fetch and filesystem errors can contain signed URLs or local paths.
    catch: (error) =>
      error instanceof AssetUploadError
        ? error
        : new AssetUploadError({ message: "Could not transfer asset to Apple" }),
  });
}
