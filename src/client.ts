import { createPrivateKey, sign } from 'node:crypto';

export type AppleCredentials = { issuerId: string; keyId: string; privateKey: string };
export type AppleRecord = { id: string; type: string; attributes: Record<string, unknown> };

const origin = 'https://api.appstoreconnect.apple.com';

function apiUrl(path: string, page?: URL): URL {
  const url = typeof path === 'string' && (page || path.startsWith('/v1/'))
    ? URL.parse(path, page ?? origin) : null;
  if (!url || url.origin !== origin || url.username || url.password || !url.pathname.startsWith('/v1/')) {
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
    const { data, links } = await response.json();
    return { data, next: links?.next };
  } catch {
    throw new Error('Invalid App Store Connect response');
  }
}

export class AppleClient {
  #credentials: AppleCredentials;
  #fetch: typeof fetch;
  #jwt = '';
  #expires = 0;

  constructor({ issuerId, keyId, privateKey }: AppleCredentials, fetcher: typeof fetch = fetch) {
    this.#credentials = { issuerId, keyId, privateKey };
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

  async #request(method: string, url: URL, data?: object, allowMissing = false): Promise<Response> {
    const headers = new Headers({ Authorization: `Bearer ${this.#token()}` });
    if (data) headers.set('Content-Type', 'application/json');
    let response: Response;
    try {
      response = await this.#fetch(url.href, {
        method, headers, redirect: 'error', body: data ? JSON.stringify({ data }) : undefined,
      });
    } catch {
      throw new Error(`App Store Connect ${method} request failed`);
    }
    if (!response.ok && !(allowMissing && response.status === 404)) {
      throw new Error(`App Store Connect ${method} failed: HTTP ${response.status}`);
    }
    return response;
  }

  async list(path: string): Promise<AppleRecord[]> {
    const results: AppleRecord[] = [];
    const seen = new Set<string>();
    let url = apiUrl(path);
    while (!seen.has(url.href)) {
      seen.add(url.href);
      const { data, next } = await document(await this.#request('GET', url));
      if (!Array.isArray(data)) throw new Error('Invalid App Store Connect list');
      for (const item of data) results.push(record(item));
      if (next == null) return results;
      url = apiUrl(next, url);
    }
    throw new Error('App Store Connect pagination loop');
  }

  async get(path: string): Promise<AppleRecord | undefined> {
    const response = await this.#request('GET', apiUrl(path), undefined, true);
    if (response.status === 404) return undefined;
    return record((await document(response)).data);
  }

  async create(path: string, data: object): Promise<AppleRecord> {
    return record((await document(await this.#request('POST', apiUrl(path), data))).data);
  }

  async update(path: string, data: object): Promise<AppleRecord> {
    return record((await document(await this.#request('PATCH', apiUrl(path), data))).data);
  }

  async delete(path: string): Promise<void> {
    await this.#request('DELETE', apiUrl(path), undefined, true);
  }
}
