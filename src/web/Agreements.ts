import { Buffer } from "node:buffer";
import { randomUUID } from "node:crypto";
import { link, open, unlink } from "node:fs/promises";
import { dirname, join } from "node:path";

import { WebFailure } from "./Iris.js";

export interface AgreementPortal {
  readonly teamId: string;
  legacyJson(path: string, body: object): Promise<unknown>;
  contractMessages(): Promise<unknown>;
}

export interface AgreementCommandPortal extends AgreementPortal {
  agreementDocument(url: string): Promise<unknown>;
}

export interface DeveloperAgreement {
  agreementId: string;
  title: string;
  version: string;
  status: string;
  dateEffective?: string;
  dateAccepted?: string;
  dateAgreeBy?: string;
  isProgramLicenseAgreement: boolean;
  programLicenseClassificationUnknown: boolean;
  pending: boolean;
}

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

function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw new WebFailure("Invalid Apple agreement response.");
  return value as Record<string, unknown>;
}

function list(value: unknown): unknown[] {
  if (!Array.isArray(value)) throw new WebFailure("Expected an Apple agreement list.");
  return value;
}

function text(value: unknown) {
  if (value == null) return "";
  if (typeof value !== "string") throw new WebFailure("Invalid Apple agreement field.");
  return value.trim();
}

function timestamp(value: unknown) {
  if (value == null) return 0;
  if (typeof value !== "number" || !Number.isSafeInteger(value) || Math.abs(value) > 8.64e15)
    throw new WebFailure("Invalid Apple agreement timestamp.");
  return value;
}

function date(ms: number) {
  return ms > 0 ? new Date(ms).toISOString() : undefined;
}

function agreement(value: unknown): DeveloperAgreement {
  const row = record(value);
  const effective = timestamp(row.dateEffective);
  const accepted = timestamp(row.dateAccepted);
  if (row.isAgreementPLA != null && typeof row.isAgreementPLA !== "boolean")
    throw new WebFailure("Invalid Apple agreement classification.");
  return {
    agreementId: text(row.agreementId),
    title: text(row.title),
    version: text(row.version),
    status: text(row.status),
    dateEffective: date(effective),
    dateAccepted: date(accepted),
    dateAgreeBy: date(timestamp(row.dateAgreeBy)),
    pending: accepted < effective,
    isProgramLicenseAgreement: row.isAgreementPLA === true,
    programLicenseClassificationUnknown: row.isAgreementPLA == null,
  };
}

// These account services report failures inside HTTP 200 responses.
function envelope(value: unknown) {
  const result = record(value);
  if (typeof result.resultCode !== "number" || !Number.isSafeInteger(result.resultCode))
    throw new WebFailure("Missing Apple agreement result code.");
  if (result.resultCode !== 0)
    throw new WebFailure(
      `Apple rejected the agreement request (resultCode ${result.resultCode}). Check the team and Account Holder role.`,
    );
  return result;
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
  const contractMessages = list(await portal.contractMessages()).map((value) => {
    const row = record(value);
    return {
      id: text(row.id),
      group: text(row.group),
      subject: text(row.subject),
      message: text(row.message),
    };
  });
  const agreements = (await history(portal)).map((row) => row.agreement);
  const notifications = record(
    envelope(await portal.legacyJson("/account/getNotifications", {})).notifications,
  );
  const byId = new Map(agreements.map((item) => [item.agreementId, item]));
  for (const value of list(notifications.agreementsOutstanding ?? [])) {
    const item = agreement(value);
    const existing = item.agreementId && byId.get(item.agreementId);
    if (!existing) {
      item.pending = true;
      agreements.push(item);
      byId.set(item.agreementId, item);
    } else {
      existing.pending = true;
      if (item.title) existing.title = item.title;
      if (item.version) existing.version = item.version;
      if (item.dateEffective) existing.dateEffective = item.dateEffective;
      if (existing.programLicenseClassificationUnknown) {
        existing.isProgramLicenseAgreement = item.isProgramLicenseAgreement;
        existing.programLicenseClassificationUnknown = item.programLicenseClassificationUnknown;
      }
    }
  }
  const pending = agreements.filter((item) => item.pending);
  const pendingAgreementIds = [...new Set(pending.map((item) => item.agreementId).filter(Boolean))];
  const warnings: string[] = [];
  if (contractMessages.length && !pending.length) {
    warnings.push(
      contractMessages.every(({ subject }) => /membership expired/i.test(subject))
        ? "Apple Developer Program membership expired. The Account Holder must renew it at https://developer.apple.com/account."
        : "App Store Connect reports an alert, but the Developer Portal identifies no pending agreement. Review the alert in App Store Connect.",
    );
  }
  return {
    teamId: portal.teamId,
    pending: !!(pending.length || contractMessages.length),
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
  if (/^text\/html\b/i.test(response.headers.get("content-type") ?? "")) return { status: 415 };
  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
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
    blocks.push(btoa(String.fromCharCode(...bytes.subarray(i, i + 24576))));
  return { status: 200, result: blocks.join("") };
}

async function downloadAgreement(portal: AgreementCommandPortal, id: string, path: string) {
  const matches = (await history(portal)).filter(({ agreement }) => agreement.agreementId === id);
  const row = matches[0];
  if (matches.length !== 1 || !row?.url)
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
  const ids = [...new Set(input.trim().split(/\s+/))];
  if (!ids.every((id) => /^[A-Za-z0-9._:-]+$/.test(id)))
    throw new WebFailure("Expected explicit agreement IDs.");
  if (action === "download") {
    if (ids.length !== 1) throw new WebFailure("Choose one agreement to download.");
    const path = await ask("New PDF file path (will not overwrite): ");
    if (!path.trim()) throw new WebFailure("Expected a PDF file path.");
    return downloadAgreement(portal, ids[0]!, path);
  }
  if (action !== "accept") throw new WebFailure("Unknown agreement command.");
  async function selectedAgreements() {
    const status = await getAgreementsStatus(portal);
    return ids.map((id) => {
      const matches = status.agreements.filter((item) => item.agreementId === id);
      const item = matches[0];
      if (matches.length !== 1 || !item?.pending || !item.title)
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
      !item?.dateAccepted ||
      item.pending ||
      (reviewed.version && item.version !== reviewed.version) ||
      (reviewed.dateEffective && item.dateEffective !== reviewed.dateEffective) ||
      (reviewed.dateAccepted && reviewed.dateAccepted === item.dateAccepted)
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
