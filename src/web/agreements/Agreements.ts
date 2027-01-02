import { Buffer } from "node:buffer";
import { randomUUID } from "node:crypto";
import { link, open, unlink } from "node:fs/promises";
import { dirname, join } from "node:path";

import { WebFailure } from "../WebAccount.js";
import {
  agreementEnvelope as envelope,
  agreementList as list,
  parseContractMessages,
  agreementRecord as record,
  agreementText as text,
  developerAgreement as agreement,
  type DeveloperAgreement,
} from "./AgreementRecords.js";

export interface AgreementPortal {
  readonly teamId: string;
  legacyJson(path: string, body: object): Promise<unknown>;
  contractMessages(): Promise<unknown>;
}

export interface AgreementCommandPortal extends AgreementPortal {
  agreementDocument(url: string): Promise<unknown>;
}

export type { DeveloperAgreement } from "./AgreementRecords.js";

export interface AgreementContractMessage {
  id: string;
  group: string;
  subject: string;
  message: string;
}

export interface AgreementsStatus {
  teamId: string;
  pending: boolean;
  pendingAgreementIds: string[];
  warnings: string[];
  contractMessages: AgreementContractMessage[];
  agreements: DeveloperAgreement[];
}

async function history(portal: AgreementPortal) {
  const result = envelope(await portal.legacyJson("/account/getAgreementHistory", {}));
  return list(result.agreements).map((row) => ({
    agreement: agreement(row),
    // Never spread the raw history record or signed link into status or receipts.
    url: text(record(row).agreementDownloadUrl),
  }));
}

export async function getAgreementsStatus(portal: AgreementPortal): Promise<AgreementsStatus> {
  const contractMessages = parseContractMessages(await portal.contractMessages());
  const agreements = (await history(portal)).map((row) => row.agreement);
  const notifications = record(
    envelope(await portal.legacyJson("/account/getNotifications", {})).notifications,
  );
  const byId = new Map(agreements.map((item) => [item.agreementId, item]));
  for (const value of list(notifications.agreementsOutstanding ?? [])) {
    const item = agreement(value);
    const existing = item.agreementId ? byId.get(item.agreementId) : undefined;
    if (existing) {
      existing.pending = true;
      if (item.title) existing.title = item.title;
      if (item.version) existing.version = item.version;
      if (item.dateEffective !== undefined) existing.dateEffective = item.dateEffective;
      if (existing.programLicenseClassificationUnknown) {
        existing.isProgramLicenseAgreement = item.isProgramLicenseAgreement;
        existing.programLicenseClassificationUnknown = item.programLicenseClassificationUnknown;
      }
    } else {
      item.pending = true;
      agreements.push(item);
      byId.set(item.agreementId, item);
    }
  }
  const pending = agreements.filter((item) => item.pending);
  const pendingAgreementIds = [...new Set(pending.map((item) => item.agreementId).filter(Boolean))];
  const warnings: string[] = [];
  if (contractMessages.length > 0 && pending.length === 0) {
    warnings.push(
      contractMessages.every(({ subject }) => /membership expired/iu.test(subject))
        ? "Apple Developer Program membership expired. The Account Holder must renew it at https://developer.apple.com/account."
        : "App Store Connect reports an alert, but the Developer Portal identifies no pending agreement. Review the alert in App Store Connect.",
    );
  }
  return {
    teamId: portal.teamId,
    pending: pending.length > 0 || contractMessages.length > 0,
    pendingAgreementIds,
    warnings,
    contractMessages,
    agreements,
  };
}

// Serialized by Browser.evaluate. Keep this function self-contained in the isolated Apple tab.
export async function agreementDocumentRequest(url: string) {
  const origin = "https://developer.apple.com";
  if ((globalThis as typeof globalThis & { location: URL }).location.origin !== origin)
    return { status: -1 };
  const target = url.startsWith("/") ? new URL(url, origin) : new URL(url);
  if (
    target.origin !== origin ||
    target.protocol !== "https:" ||
    target.username ||
    target.password
  )
    return { status: 400 };
  const response = await fetch(target, {
    mode: "same-origin",
    credentials: "same-origin",
    redirect: "error",
    cache: "no-store",
    referrer: origin + "/account",
    headers: { Accept: "application/pdf, application/octet-stream" },
    signal: AbortSignal.timeout(25_000),
  });
  if (response.status !== 200 || !response.body) return { status: response.status };
  if (/^text\/html\b/iu.test(response.headers.get("content-type") ?? "")) return { status: 415 };
  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const chunk = await reader.read();
    if (chunk.done) break;
    const value: unknown = chunk.value;
    if (!(value instanceof Uint8Array)) return { status: 415 };
    size += value.length;
    if (size > 64 * 1024 * 1024) {
      await reader.cancel();
      return { status: 413 };
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.length;
  }
  // Each non-final block must be a multiple of three bytes to avoid base64 padding.
  const blocks: string[] = [];
  for (let i = 0; i < size; i += 24576)
    blocks.push(btoa(String.fromCodePoint(...bytes.subarray(i, i + 24576))));
  return { status: 200, result: blocks.join("") };
}

async function downloadAgreement(portal: AgreementCommandPortal, id: string, path: string) {
  const matches = (await history(portal)).filter(({ agreement }) => agreement.agreementId === id);
  const row = matches[0];
  if (matches.length !== 1 || !row || !row.url)
    throw new WebFailure("Expected one agreement with a download link in this team's history.");
  const encoded = await portal.agreementDocument(row.url).catch(() => {
    throw new WebFailure("Agreement download failed. Check the Developer portal session.");
  });
  if (typeof encoded !== "string" || encoded.length > 4 * Math.ceil((64 * 1024 * 1024) / 3))
    throw new WebFailure("Missing or oversized agreement download.");
  const bytes = Buffer.from(encoded, "base64");
  if (bytes.length > 64 * 1024 * 1024 || bytes.toString("latin1", 0, 5) !== "%PDF-")
    throw new WebFailure("Apple did not return an agreement PDF.");
  const temporary = join(dirname(path), `.agreement-${randomUUID()}`);
  const file = await open(temporary, "wx", 0o600).catch(() => {
    throw new WebFailure("Cannot create a temporary agreement file in the destination directory.");
  });
  try {
    await file.writeFile(bytes);
    await file.sync();
    await link(temporary, path);
  } catch {
    throw new WebFailure(
      "Cannot save agreement. Choose a writable destination that does not already exist.",
    );
  } finally {
    await file.close();
    await unlink(temporary);
  }
  return {
    teamId: portal.teamId,
    agreementId: id,
    title: row.agreement.title,
    version: row.agreement.version,
    path,
    bytesWritten: bytes.length,
  };
}

/** Only call from the interactive login terminal, never from a session operation. */
export async function runAgreementCommand(
  portal: AgreementCommandPortal,
  action: "download" | "accept",
  ask: (label: string) => Promise<string>,
) {
  const input = await ask(
    action === "download" ? "Agreement ID: " : "Pending agreement IDs (space-separated): ",
  );
  const ids = [...new Set(input.trim().split(/\s+/u))];
  if (!ids.every((id) => /^[A-Za-z0-9._:-]+$/u.test(id)))
    throw new WebFailure("Expected explicit agreement IDs.");
  if (action === "download") {
    if (ids.length !== 1) throw new WebFailure("Choose one agreement to download.");
    const path = await ask("New PDF file path (will not overwrite): ");
    if (!path.trim()) throw new WebFailure("Expected a PDF file path.");
    return downloadAgreement(portal, ids[0]!, path);
  }
  if (action !== "accept") throw new WebFailure("Unknown agreement command.");
  return acceptAgreements(portal, ids, ask);
}

async function acceptAgreements(
  portal: AgreementPortal,
  ids: string[],
  ask: (label: string) => Promise<string>,
) {
  async function selectedAgreements() {
    const status = await getAgreementsStatus(portal);
    return ids.map((id) => {
      const matches = status.agreements.filter((item) => item.agreementId === id);
      const item = matches[0];
      if (matches.length !== 1 || item?.pending !== true || !item.title)
        throw new WebFailure(
          `Expected one identifiable pending agreement for ${id}. Check agreement status.`,
        );
      return item;
    });
  }
  const selected = await selectedAgreements();
  const phrase = `ACCEPT ${portal.teamId} ${ids.join(" ")}`;
  const review = selected
    .map(({ agreementId, title, version, dateEffective }) =>
      JSON.stringify({ agreementId, title, version, dateEffective }),
    )
    .join("\n");
  if (
    (await ask(
      `${review}\nThis is a legal action. As Account Holder, confirm you reviewed and accept these agreements. Type ${phrase}: `,
    )) !== phrase
  )
    throw new WebFailure("Agreement acceptance not confirmed.");
  if (JSON.stringify(await selectedAgreements()) !== JSON.stringify(selected))
    throw new WebFailure("Pending agreements changed. Review the terms again.");
  return submitAcceptance(portal, ids, selected);
}

async function submitAcceptance(
  portal: AgreementPortal,
  ids: string[],
  selected: DeveloperAgreement[],
) {
  let result: Record<string, unknown>;
  try {
    result = record(await portal.legacyJson("/account/acceptAgreements", { agreementIds: ids }));
    if (!Number.isSafeInteger(result.resultCode))
      throw new WebFailure("Missing acceptance result.");
  } catch {
    throw new WebFailure(
      "Apple may have recorded acceptance. Check agreement status before retrying.",
    );
  }
  envelope(result);
  // Only history verifies the write. A banner or notification failure must not mask success.
  const after = await history(portal).catch(() => {
    throw new WebFailure(
      "Apple reported success but history could not be read. Check agreement status before retrying.",
    );
  });
  const agreements = selected.map((reviewed) => {
    const id = reviewed.agreementId;
    const matches = after.filter(({ agreement }) => agreement.agreementId === id);
    const item = matches[0]?.agreement;
    if (
      matches.length !== 1 ||
      item?.dateAccepted === undefined ||
      item.pending ||
      (reviewed.version && item.version !== reviewed.version) ||
      (reviewed.dateEffective !== undefined && item.dateEffective !== reviewed.dateEffective) ||
      (reviewed.dateAccepted !== undefined && reviewed.dateAccepted === item.dateAccepted)
    )
      throw new WebFailure(
        `Cannot verify acceptance of ${id}. Check agreement status before retrying.`,
      );
    return item;
  });
  return {
    teamId: portal.teamId,
    agreementIds: ids,
    status: "accepted",
    verified: true,
    agreements,
  } as const;
}
