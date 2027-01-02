import { Buffer } from "node:buffer";
import { spawn } from "node:child_process";
import { log } from "node:console";
import { once } from "node:events";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";

import type { webOperations, WebRequest } from "../session/Operations.js";
import { checkAccount, webAccount, WebFailure, type WebAccount } from "../WebAccount.js";

type Run = ReturnType<typeof webOperations>;
interface SessionMessage {
  account: unknown;
  operation: WebRequest;
  teamId?: string;
}

export async function runWithSession(
  command: string[],
  socket: string,
  account: WebAccount,
  teamId: string | undefined,
  signal: AbortSignal,
) {
  const env = {
    ...process.env,
    APPLE_WEB_SOCKET: socket,
    APPLE_ACCOUNT: account.account,
    APPLE_PROVIDER_ID: String(account.providerId),
    APPLE_TEAM_ID: teamId,
  };
  // Never silently redirect a project pinned to a different account or team.
  for (const key of ["APPLE_ACCOUNT", "APPLE_PROVIDER_ID", "APPLE_TEAM_ID"] as const) {
    const expected = process.env[key]?.trim() ?? "";
    if (expected && (key === "APPLE_ACCOUNT" ? expected.toLowerCase() : expected) !== env[key]) {
      throw new WebFailure(
        `${key} does not match the confirmed login. Check the selected account and team.`,
      );
    }
  }
  signal.throwIfAborted();
  const [executable = "", ...args] = command;
  if (!executable) throw new WebFailure("Missing command to run.");
  const child = spawn(executable, args, { env, stdio: "inherit", shell: false });
  const stop = () => {
    child.kill("SIGTERM");
  };
  signal.addEventListener("abort", stop, { once: true });
  try {
    const [code] = (await once(child, "close")) as [number | null];
    process.exitCode = code ?? 1;
  } catch {
    throw new WebFailure("Could not launch the command. Check the executable and PATH.");
  } finally {
    signal.removeEventListener("abort", stop);
  }
}

async function readSessionMessage(req: IncomingMessage, account: WebAccount) {
  if (
    req.method !== "POST" ||
    req.url !== "/web" ||
    req.headers["content-type"] !== "application/json"
  )
    throw new WebFailure("Expected a web request.");
  let body = "";
  req.setEncoding("utf8");
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 16_384) throw new WebFailure("Request too large.");
  }
  const message = JSON.parse(body) as SessionMessage;
  checkAccount(account, webAccount(message.account));
  if (
    message.operation?.operation === "createKey" &&
    message.operation.props?.privateKey !== undefined
  )
    throw new WebFailure("A socket request cannot select a private key directory.");
  return message;
}

async function respond(
  message: SessionMessage,
  res: ServerResponse,
  run: Run,
  signal: AbortSignal,
) {
  if (res.destroyed || signal.aborted) return;
  const disconnected = new AbortController();
  res.once("close", () => {
    disconnected.abort();
  });
  const value = await run(
    message.operation,
    message.teamId,
    AbortSignal.any([signal, disconnected.signal]),
  );
  if (
    message.operation.operation === "createKey" &&
    value !== null &&
    typeof value === "object" &&
    "keyId" in value &&
    (value.keyId ?? "")
  )
    log(`Created key ${value.keyId} and saved its private file.`);
  res.end(JSON.stringify({ value }));
}

function sessionServer(account: WebAccount, run: Run, signal: AbortSignal) {
  // Serialize preflight and creation so a concurrent plan cannot race a local write.
  let queue = Promise.resolve();
  async function handle(req: IncomingMessage, res: ServerResponse) {
    res.setHeader("Content-Type", "application/json");
    const message = await readSessionMessage(req, account);
    const task = queue.then(() => respond(message, res, run, signal));
    queue = task.catch(() => {});
    await task;
  }
  const server = createServer({ requestTimeout: 10_000 }, (req, res) => {
    void handle(req, res).catch((error: unknown) => {
      res.statusCode = 400;
      res.end(
        JSON.stringify({
          error:
            error instanceof WebFailure
              ? error.message
              : "Check the signed-in Apple tab and retry reads only.",
        }),
      );
    });
  });
  return { server, drain: () => queue };
}

export async function serve(
  socket: string,
  account: WebAccount,
  run: Run,
  access: string,
  signal: AbortSignal,
  command?: () => Promise<void>,
) {
  if (Buffer.byteLength(socket) > 103)
    throw new WebFailure("Home directory path too long for the local web session socket.");
  const { server, drain } = sessionServer(account, run, signal);
  server.listen(socket);
  await once(server, "listening");
  try {
    if (command) {
      log(`Session ready (${access}). Running command.`);
      await command();
      return;
    }
    log(
      `Session ready (${access}). In another terminal run:\nexport APPLE_WEB_SOCKET='${socket.replaceAll("'", "'\\''")}'`,
    );
    log("Press Ctrl+C or close the browser to end the session.");
    if (!signal.aborted) await once(signal, "abort");
  } finally {
    server.close();
    server.closeAllConnections();
    await drain();
  }
}
