import { constants } from "node:fs";
import { open, type FileHandle } from "node:fs/promises";
import { basename } from "node:path";

import { Stack } from "alchemy/Stack";
import { Effect, Option } from "effect";

import { AppleApi } from "./AppleApi.js";
import type { RequestFor, Schemas } from "./client.js";
import { assets, type AssetInputs } from "./generated/Assets.js";
import { AssetUploadError, transferAsset } from "./UploadTransport.js";

export { AssetUploadError, type AssetInputs };
export type AssetKind = keyof AssetInputs;
type Binding = (typeof assets)[AssetKind];

export interface AssetReceipt {
  id: string;
  type: string;
  fileName?: string;
  fileSize?: number;
  state?: string;
  videoState?: string;
}

interface AssetRecord {
  id: string;
  type: string;
  attributes?: {
    fileSize?: number;
    fileName?: string;
    sourceFileChecksum?: string;
    uploadOperations?: Schemas["UploadOperation"][];
    assetDeliveryState?: Schemas["AppMediaAssetState"];
    videoDeliveryState?: Schemas["AppMediaVideoState"];
    state?: string;
  };
}

const invalid = (message: string) => new AssetUploadError({ message });

function nonempty(value: unknown): value is string {
  // oxlint-disable-next-line no-control-regex -- reject ASCII control characters in upload metadata.
  return typeof value === "string" && value.trim() !== "" && !/[\x00-\x1f\x7f]/.test(value);
}

function reservation(binding: Binding, input: AssetInputs[AssetKind], fileSize: number) {
  const fileName = input.fileName ?? basename(input.file);
  if (!nonempty(fileName) || /[/\\]/.test(fileName) || fileName === "." || fileName === "..") {
    throw invalid("Expected an asset file name without a path.");
  }
  const attributes: Record<string, unknown> = { fileSize, fileName };
  const relationships: Record<string, unknown> = {};
  const options: Record<string, unknown> = { ...input };
  for (const key of binding.required) {
    if (!nonempty(options[key])) throw invalid(`Missing asset field: ${key}`);
  }
  for (const [key, choices] of Object.entries(binding.extra)) {
    const value = options[key];
    if (value === undefined) continue;
    if (
      value !== null &&
      (!nonempty(value) || (Array.isArray(choices) && !choices.includes(value)))
    ) {
      throw invalid(`Invalid asset field: ${key}`);
    }
    attributes[key] = value;
  }
  const owners = binding.parents.filter((parent) => options[parent.key] !== undefined);
  if (binding.parents.length && owners.length !== 1)
    throw invalid("Select exactly one parent for this asset.");
  for (const { key, name, target } of owners) {
    const id = options[key];
    if (!nonempty(id)) throw invalid(`Missing asset parent: ${key}`);
    relationships[name] = { data: { type: target, id } };
  }
  if (binding.placements && options.placementIds !== undefined) {
    const ids = options.placementIds;
    if (!Array.isArray(ids) || !ids.every(nonempty) || new Set(ids).size !== ids.length)
      throw invalid("Invalid asset placement IDs.");
    relationships.placements = {
      data: ids.map((id) => ({ type: "appAssetLibraryPlacements", id })),
    };
  }
  // The generator checks the type, parent linkage and required fields against each create request.
  return {
    body: { data: { type: binding.type, attributes, ...(owners.length && { relationships }) } },
  } as RequestFor<Binding["reserve"]>;
}

function receipt(
  record: AssetRecord,
  binding: Binding,
  expectedId?: string,
): Effect.Effect<AssetReceipt, AssetUploadError> {
  if (
    record?.type !== binding.type ||
    !nonempty(record.id) ||
    record.id === "." ||
    record.id === ".." ||
    (expectedId !== undefined && expectedId !== record.id)
  )
    return Effect.fail(invalid("Apple returned an unexpected asset identity."));
  const { fileName, fileSize, state, assetDeliveryState, videoDeliveryState } =
    record.attributes ?? {};
  // Do not return or persist signed upload URLs, headers, tokens or download links.
  return Effect.succeed({
    id: record.id,
    type: record.type,
    fileName,
    fileSize,
    state: assetDeliveryState?.state ?? state,
    videoState: videoDeliveryState?.state,
  });
}

const stat = (file: FileHandle) =>
  Effect.tryPromise({
    try: () => file.stat({ bigint: true }),
    catch: () => invalid("Could not inspect the asset file."),
  });

/** Read delivery status without reserving or uploading another copy. */
export const assetStatus = Effect.fn(function* (kind: AssetKind, id: string) {
  if (!Object.hasOwn(assets, kind) || !nonempty(id))
    return yield* invalid("Expected an asset family and Apple ID.");
  const client = yield* AppleApi;
  const binding = assets[kind];
  const response = yield* client.call(binding.read, { path: { id } });
  return yield* receipt(response.data, binding, id);
});

/** Explicit one-shot upload. A successful commit can still be processing on Apple's side. */
export function uploadAsset<K extends AssetKind>(kind: K, input: AssetInputs[NoInfer<K>]) {
  return Effect.scoped(
    Effect.gen(function* () {
      if (Option.isSome(yield* Effect.serviceOption(Stack)))
        return yield* invalid("Run asset uploads outside stack planning and deployment.");
      if (!Object.hasOwn(assets, kind) || !nonempty(input?.file))
        return yield* invalid("Expected an asset family and local file.");
      const binding = assets[kind];
      const client = yield* AppleApi;
      const file = yield* Effect.acquireRelease(
        Effect.tryPromise({
          try: () => open(input.file, constants.O_RDONLY | constants.O_NONBLOCK),
          catch: () => invalid("Could not open the asset file."),
        }),
        (handle) => Effect.promise(() => handle.close()),
      );
      const before = yield* stat(file);
      const size = Number(before.size);
      if (!before.isFile() || !Number.isSafeInteger(size) || size <= 0)
        return yield* invalid("Expected a nonempty regular file.");
      const request = yield* Effect.try({
        try: () => reservation(binding, input, size),
        catch: (e) => (e instanceof AssetUploadError ? e : invalid("Invalid asset reservation.")),
      });
      const reserved = yield* client.call(binding.reserve, request);
      const asset = yield* receipt(reserved.data, binding);
      const { id } = asset;
      const upload = Effect.gen(function* () {
        if (
          (asset.state && asset.state !== "AWAITING_UPLOAD") ||
          (asset.fileSize !== undefined && asset.fileSize !== size) ||
          (asset.fileName !== undefined && asset.fileName !== request.body.data.attributes.fileName)
        ) {
          return yield* invalid(
            "The reservation does not match the file or is no longer awaiting upload.",
          );
        }
        const record: AssetRecord = reserved.data;
        const checksum = yield* transferAsset(file, size, record.attributes?.uploadOperations);
        const after = yield* stat(file);
        if (
          before.size !== after.size ||
          before.mtimeNs !== after.mtimeNs ||
          before.ctimeNs !== after.ctimeNs
        ) {
          return yield* invalid("The file changed during upload. It was not committed.");
        }
        const attributes = binding.checksum
          ? { uploaded: true, sourceFileChecksum: checksum }
          : { uploaded: true };
        // The response type and commit discriminator are matched by the generator.
        const commit = { path: { id }, body: { data: { id, type: binding.type, attributes } } };
        const committed = yield* client.call(
          binding.commit,
          commit as RequestFor<Binding["commit"]>,
        );
        const result = yield* receipt(committed.data, binding, id);
        const returned: AssetRecord = committed.data;
        if (
          returned.attributes?.sourceFileChecksum &&
          returned.attributes.sourceFileChecksum.toLowerCase() !== checksum
        ) {
          return yield* invalid("Apple returned a different checksum.");
        }
        if (result.state === "FAILED" || result.videoState === "FAILED")
          return yield* invalid("Apple reported failed delivery.");
        return result;
      });
      return yield* upload.pipe(
        Effect.mapError((error) =>
          invalid(
            `${error instanceof AssetUploadError ? error.message : "Could not confirm the commit."} Inspect ${kind} ${id} before retrying.`,
          ),
        ),
      );
    }),
  );
}
