import { AlchemyContext, inMemoryState } from "alchemy";
import { ArtifactStore, createArtifactStore } from "alchemy/Artifacts";
import { CredentialsStoreLive } from "alchemy/Auth/Credentials";
import { ProfileStore } from "alchemy/Auth/Profile";
import { layerNonInteractive } from "alchemy/Interaction";
import { Stage } from "alchemy/Stage";
import { ConfigProvider, Effect, FileSystem, Layer, Path, Stdio, Terminal } from "effect";
import { layerWebCrypto as digest } from "effect/crypto/Digest";
import { layerWebCrypto as random } from "effect/crypto/SecureRandom";
import * as HttpClient from "effect/http/HttpClient";
import { ChildProcessSpawner } from "effect/process/ChildProcessSpawner";
import { layerWebSocketConstructorGlobal } from "effect/socket/Socket";

// Exercise the real planner and state store without loading the CLI platform peer,
// opening a terminal or reading the developer's credentials and local profiles.
export const engine = Layer.mergeAll(
  Layer.succeed(Stage, "test"),
  Layer.succeed(AlchemyContext, { dotAlchemy: ".alchemy", dev: false, adopt: false }),
  Layer.succeed(ArtifactStore, createArtifactStore()),
  inMemoryState(),
  layerNonInteractive(),
  digest,
  random,
  FileSystem.layerNoop({}),
  Path.layer,
  Stdio.layerTest({}),
  layerWebSocketConstructorGlobal,
  Layer.mock(ChildProcessSpawner, {}),
  Layer.succeed(
    HttpClient.HttpClient,
    HttpClient.make(() => Effect.die("Unexpected HTTP request")),
  ),
  Layer.mock(Terminal.Terminal, { "~effect/Terminal": "~effect/Terminal" }),
  ConfigProvider.layer(
    ConfigProvider.fromUnknown({ APPLE_ACCOUNT: "test@example.com", APPLE_PROVIDER_ID: "1" }),
  ),
  Layer.mock(ProfileStore, {}),
  CredentialsStoreLive.pipe(Layer.provide(FileSystem.layerNoop({}))),
);
