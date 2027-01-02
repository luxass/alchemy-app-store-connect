import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts", "src/client.ts", "src/web/index.ts", "src/web/cli.ts"],
  platform: "node",
  target: "node24",
  format: "esm",
  fixedExtension: false,
  clean: true,
  // TypeScript preserves the separate resource type and constructor exports.
  dts: false,
});
