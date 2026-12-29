import { createPrivateKey, sign } from 'node:crypto';
import type { Operations } from './operations.js';
import { routes, type Route } from './routes.js';

export type { Operations, Schemas } from './operations.js';
export type OperationId = keyof Operations;
export type RequestFor<K extends OperationId> = Operations[K]['input'];
export type ResponseFor<K extends OperationId> = Operations[K]['output'];

export class AppleHttpError extends Error {
  readonly status: number;
  constructor(method: string, status: number) {
    super(`App Store Connect ${method} failed: HTTP ${status}`);
    this.status = status;
  }
}

export type AppleCredentials = { issuerId: string; keyId: string; privateKey: string };
export type AppleRecord = { id: string; type: string; attributes: Record<string, unknown> };

type CollectionId = {
  [K in OperationId]: (typeof routes)[K][0] extends 'GET'
    ? ResponseFor<K> extends { data: unknown[]; links: { next?: string | null } } ? K : never
    : never
}[OperationId];

const origin = 'https://api.appstoreconnect.apple.com';

function apiUrl(path: string, page?: URL): URL {
  const url = typeof path === 'string' && (page || /^\/v[123]\//.test(path))
    ? URL.parse(path, page ?? origin) : null;
  if (!url || url.origin !== origin || url.username || url.password || !/^\/v[123]\//.test(url.pathname)
    || (page && url.pathname.split('/')[1] !== page.pathname.split('/')[1])) {
    throw new Error('Invalid App Store Connect URL');
  }
  url.hash = '';
  return url;
}

function encode(value: object): string {
  return Buffer.from(JSON.stringify(value)).toString('base64url');
}

function record(value: unknown): AppleRecord {
  if (!value || typeof value !== 'object' || !('id' in value) || typeof value.id !== 'string'
    || !('type' in value) || typeof value.type !== 'string') {
    throw new Error('Invalid App Store Connect record');
  }
  const attributes = 'attributes' in value ? value.attributes : {};
  if (!attributes || typeof attributes !== 'object' || Array.isArray(attributes)) {
    throw new Error('Invalid App Store Connect attributes');
  }
  return { ...value, id: value.id, type: value.type, attributes: attributes as Record<string, unknown> };
}

async function document(response: Response) {
  try {
    return await response.json();
  } catch {
    throw new Error('Invalid App Store Connect response');
  }
}

function environmentCredentials(): AppleCredentials {
  function required(key: string) {
    const value = process.env[`APP_STORE_CONNECT_${key}`];
    if (!value) throw new Error(`Missing APP_STORE_CONNECT_${key}`);
    return value;
  }
  return {
    issuerId: required('ISSUER_ID'),
    keyId: required('KEY_ID'),
    privateKey: required('PRIVATE_KEY'),
  };
}

function prepare(operation: OperationId, input: RequestFor<OperationId>) {
  if (!Object.hasOwn(routes, operation)) throw new Error('Unknown App Store Connect operation');
  const [method, path, required, hasBody, formats]: Route = routes[operation];
  const args: { path?: { id: string }; query?: object; body?: unknown } = input;
  const id = args.path?.id;
  if (path.includes('{id}') && (!id || id === '.' || id === '..' || typeof id !== 'string')) {
    throw new Error(`${operation} requires path.id`);
  }
  const url = apiUrl(path.replace('{id}', encodeURIComponent(id ?? '')));
  for (const [key, value] of Object.entries(args.query ?? {})) {
    if (value != null) url.searchParams.set(key, Array.isArray(value) ? value.join(',') : String(value));
  }
  for (const key of required) {
    if (!url.searchParams.get(key)) throw new Error(`${operation} requires query.${key}`);
  }
  if (hasBody !== (args.body != null)) throw new Error(`Invalid request body for ${operation}`);
  return { method, url, formats, body: args.body };
}

export class AppleClient {
  #credentials: AppleCredentials;
  #fetch: typeof fetch;
  #jwt = '';
  #expires = 0;

  constructor(credentials: AppleCredentials = environmentCredentials(), fetcher: typeof fetch = fetch) {
    this.#credentials = { ...credentials };
    this.#fetch = fetcher;
  }

  #token(): string {
    const now = Math.floor(Date.now() / 1000);
    if (now < this.#expires - 30) return this.#jwt;
    const { issuerId, keyId, privateKey } = this.#credentials;
    const exp = now + 600;
    try {
      const key = createPrivateKey(privateKey);
      if (key.asymmetricKeyDetails?.namedCurve !== 'prime256v1') throw new Error();
      const header = encode({ alg: 'ES256', kid: keyId, typ: 'JWT' });
      const claims = encode({ iss: issuerId, iat: now, exp, aud: 'appstoreconnect-v1' });
      const input = `${header}.${claims}`;
      const signature = sign('sha256', Buffer.from(input), { key, dsaEncoding: 'ieee-p1363' });
      this.#jwt = `${input}.${signature.toString('base64url')}`;
      this.#expires = exp;
      return this.#jwt;
    } catch {
      throw new Error('Cannot sign App Store Connect token');
    }
  }

  async #request(method: string, url: URL, body?: unknown, allowMissing = false, accept?: string): Promise<Response> {
    const headers = new Headers({ Authorization: `Bearer ${this.#token()}` });
    if (accept) headers.set('Accept', accept);
    if (body !== undefined) headers.set('Content-Type', 'application/json');
    let response: Response;
    try {
      response = await this.#fetch(url.href, {
        method, headers, redirect: 'error', body: JSON.stringify(body),
      });
    } catch {
      throw new Error(`App Store Connect ${method} request failed`);
    }
    if (!response.ok && !(allowMissing && response.status === 404)) {
      throw new AppleHttpError(method, response.status);
    }
    return response;
  }

  /** Send one operation, preserving the full document, including links and included records. */
  async call<K extends OperationId>(
    operation: K,
    input: RequestFor<NoInfer<K>>,
    accept?: Operations[NoInfer<K>]['formats'],
  ): Promise<ResponseFor<K>> {
    const { method, url, formats, body } = prepare(operation, input);
    if (accept && !formats.includes(accept)) throw new Error('Unsupported Apple response format');
    const format = accept ?? formats[0];
    const response = await this.#request(method, url, body, false, format);
    if (!format || response.status === 204) return undefined as ResponseFor<K>;
    if (format.endsWith('json')) return await document(response) as ResponseFor<K>;
    return new Uint8Array(await response.arrayBuffer()) as ResponseFor<K>;
  }

  async *#pages(url: URL) {
    const seen = new Set<string>();
    while (!seen.has(url.href)) {
      seen.add(url.href);
      const page = await document(await this.#request('GET', url, undefined, false, 'application/json'));
      if (!Array.isArray(page?.data)) throw new Error('Invalid App Store Connect list');
      const next = page.links?.next;
      yield page;
      if (next == null) return;
      url = apiUrl(next, url);
    }
    throw new Error('App Store Connect pagination loop');
  }

  /** Follow Apple's next links without losing each page's included records. */
  async *pages<K extends CollectionId>(operation: K, input: RequestFor<NoInfer<K>>): AsyncGenerator<ResponseFor<K>> {
    const { method, url } = prepare(operation, input);
    if (method !== 'GET') throw new Error('Pagination requires a GET operation');
    yield* this.#pages(url);
  }

  async list(path: string): Promise<AppleRecord[]> {
    const results: AppleRecord[] = [];
    for await (const page of this.#pages(apiUrl(path))) {
      for (const item of page.data) results.push(record(item));
    }
    return results;
  }

  async get(path: string): Promise<AppleRecord | undefined> {
    const response = await this.#request('GET', apiUrl(path), undefined, true);
    if (response.status === 404) return undefined;
    return record((await document(response)).data);
  }

  async create(path: string, data: object): Promise<AppleRecord> {
    return record((await document(await this.#request('POST', apiUrl(path), { data }))).data);
  }

  async update(path: string, data: object): Promise<AppleRecord> {
    return record((await document(await this.#request('PATCH', apiUrl(path), { data }))).data);
  }

  async delete(path: string): Promise<void> {
    await this.#request('DELETE', apiUrl(path), undefined, true);
  }
}
