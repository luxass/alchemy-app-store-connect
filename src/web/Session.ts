import { lstat } from 'node:fs/promises';
import { request } from 'node:http';
import { basename, dirname, isAbsolute } from 'node:path';
import { Context, Data, Effect } from 'effect';
import { WebFailure, webAccount, type AppProps, type AppRecord, type AppRequest, type WebAccount } from './Iris.js';

export class AppleWebError extends Data.TaggedError('AppleWebError')<{ message: string }> {}

export interface WebOptions extends WebAccount {
  /** Private local socket printed by apple-web login. Defaults to APPLE_WEB_SOCKET. */
  socket?: string;
}

async function verifySocket(path: string | undefined) {
  if (!path || !isAbsolute(path) || basename(path) !== 'session.sock') {
    throw new WebFailure('Set APPLE_WEB_SOCKET to the path printed by apple-web login.');
  }
  const dir = await lstat(dirname(path));
  const socket = await lstat(path);
  if (!dir.isDirectory() || !socket.isSocket() || dir.uid !== process.getuid?.() || socket.uid !== dir.uid || (dir.mode & 0o077)) {
    throw new WebFailure('Apple web sessions require a private, user-owned socket directory.');
  }
  return path;
}

function send(socketPath: string, account: WebAccount, operation: AppRequest, signal: AbortSignal) {
  return new Promise<AppRecord | undefined>((resolve, reject) => {
    const req = request({
      socketPath, path: '/app', method: 'POST', agent: false,
      signal: AbortSignal.any([signal, AbortSignal.timeout(180_000)]),
      headers: { 'Content-Type': 'application/json' },
    }, response => {
      let body = '';
      response.setEncoding('utf8');
      response.on('error', reject);
      response.on('data', chunk => { body += chunk; });
      response.on('end', () => {
        try {
          const result = JSON.parse(body);
          if (response.statusCode !== 200) return reject(new WebFailure(result.error));
          resolve(result.app);
        } catch (error) { reject(error); }
      });
    });
    req.on('error', reject);
    req.end(JSON.stringify({ account, operation }));
  });
}

export function webClient(options: WebOptions) {
  const run = (operation: AppRequest) => Effect.tryPromise({
    try: async signal => {
      const socket = await verifySocket(options.socket ?? process.env.APPLE_WEB_SOCKET);
      return send(socket, webAccount(options), operation, signal);
    },
    catch: error => new AppleWebError({ message: error instanceof WebFailure ? error.message :
      'Apple web session unavailable. Check App Store Connect before retrying and run apple-web login.' }),
  });
  const required = (operation: AppRequest) => run(operation).pipe(Effect.flatMap(app => app
    ? Effect.succeed(app) : Effect.fail(new AppleWebError({ message: 'Cannot confirm the Apple app.' }))));
  return {
    findApp: (bundleId: string) => run({ operation: 'find', bundleId }),
    getApp: (id: string) => required({ operation: 'get', id }),
    createApp: (props: AppProps) => required({ operation: 'create', props }),
  };
}

export class AppleWebApi extends Context.Service<AppleWebApi, ReturnType<typeof webClient>>()('AppStoreConnect.Web.Api') {}
