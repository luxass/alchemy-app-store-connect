import { stdin, stdout } from "node:process";
import { createInterface } from "node:readline/promises";

import { WebFailure } from "../WebAccount.js";

export type Ask = (label: string, signal?: AbortSignal) => Promise<string>;

export interface Terminal {
  ask: Ask;
  signal: AbortSignal;
  stop: () => void;
  releaseInput(): void;
  close(): void;
}

export function interactiveTerminal(): Terminal {
  if (!stdin.isTTY || !stdout.isTTY || process.platform === "win32")
    throw new WebFailure("Run apple-web in an interactive macOS or Linux terminal.");
  const terminal = createInterface({ input: stdin, output: stdout });
  const controller = new AbortController();
  const stop = () => {
    controller.abort();
  };
  terminal.on("SIGINT", stop);
  terminal.on("close", stop);
  process.once("SIGINT", stop);
  process.once("SIGTERM", stop);
  const ask = async (label: string, signal = controller.signal) =>
    (await terminal.question(label, { signal })).trim();
  return {
    ask,
    stop,
    signal: controller.signal,
    releaseInput() {
      // Give the child exclusive use of stdin, including interactive Alchemy prompts.
      terminal.off("close", stop);
      terminal.close();
    },
    close() {
      process.off("SIGINT", stop);
      process.off("SIGTERM", stop);
      terminal.close();
    },
  };
}
