import type { AppleTransport } from "./browser/Browser.js";

export interface WebAccount {
  /** Apple Account email shown by App Store Connect. */
  account: string;
  /** Numeric App Store Connect provider, not the Developer Program team ID. */
  providerId: number;
}

export class WebFailure extends Error {}

export function object(value: unknown): Record<string, unknown> {
  if (value === null || typeof value !== "object" || Array.isArray(value))
    throw new WebFailure("Expected an Apple web record.");
  return value as Record<string, unknown>;
}

export function field(value: unknown) {
  if (typeof value !== "string" || !value.trim())
    throw new WebFailure("Missing required Apple web field.");
  return value;
}

export function webAccount(value: unknown): WebAccount {
  const { account, providerId } = object(value);
  if (typeof providerId !== "number" || !Number.isSafeInteger(providerId) || providerId <= 0) {
    throw new WebFailure("Select an App Store Connect provider and check its numeric ID.");
  }
  return { account: field(account).trim().toLowerCase(), providerId };
}

export function checkAccount(expected: WebAccount, actual: WebAccount) {
  if (expected.account !== actual.account || expected.providerId !== actual.providerId) {
    throw new WebFailure(
      "Apple account or provider changed. Sign in again with the selected provider.",
    );
  }
}

export async function currentAccount(browser: AppleTransport) {
  const { status, result } = await browser.call("/olympus/v1/session");
  if (status !== 200 || result == null) throw new WebFailure("Sign in to App Store Connect again.");
  return webAccount(result);
}

// Do not infer identity or absence from a partial collection.
export function completeCollection(response: unknown, message: string): unknown[] {
  const { data, links, meta } = object(response);
  const page = object(object(meta ?? {}).paging ?? {});
  if (
    !Array.isArray(data) ||
    object(links ?? {}).next != null ||
    page.nextCursor != null ||
    (page.offset != null && page.offset !== 0) ||
    (page.total != null && page.total !== data.length)
  )
    throw new WebFailure(message);
  return data;
}
