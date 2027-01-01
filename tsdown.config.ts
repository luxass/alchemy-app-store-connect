import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts", "src/client.ts"],
  platform: "node",
  target: "node24",
  format: "esm",
  fixedExtension: false,
  clean: true,
  dts: true,
});
