import { portalRecordParser } from "../PortalRecords.js";
import { WebFailure } from "../WebAccount.js";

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

export const agreementRecord = portalRecordParser("Invalid Apple agreement response.");

export function agreementList(value: unknown): unknown[] {
  if (!Array.isArray(value)) throw new WebFailure("Expected an Apple agreement list.");
  return value;
}

// These account services report failures inside HTTP 200 responses.
export function agreementEnvelope(value: unknown) {
  const result = agreementRecord(value);
  if (typeof result.resultCode !== "number" || !Number.isSafeInteger(result.resultCode))
    throw new WebFailure("Missing Apple agreement result code.");
  if (result.resultCode !== 0)
    throw new WebFailure(
      `Apple rejected the agreement request (resultCode ${result.resultCode}). Check the team and Account Holder role.`,
    );
  return result;
}

export function agreementText(value: unknown) {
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

export function parseContractMessages(messages: unknown) {
  return agreementList(messages).map((value) => {
    const row = agreementRecord(value);
    return {
      id: agreementText(row.id),
      group: agreementText(row.group),
      subject: agreementText(row.subject),
      message: agreementText(row.message),
    };
  });
}

export function developerAgreement(value: unknown): DeveloperAgreement {
  const row = agreementRecord(value);
  const effective = timestamp(row.dateEffective);
  const accepted = timestamp(row.dateAccepted);
  if (row.isAgreementPLA != null && typeof row.isAgreementPLA !== "boolean")
    throw new WebFailure("Invalid Apple agreement classification.");
  return {
    agreementId: agreementText(row.agreementId),
    title: agreementText(row.title),
    version: agreementText(row.version),
    status: agreementText(row.status),
    dateEffective: date(effective),
    dateAccepted: date(accepted),
    dateAgreeBy: date(timestamp(row.dateAgreeBy)),
    pending: accepted < effective,
    isProgramLicenseAgreement: row.isAgreementPLA === true,
    programLicenseClassificationUnknown: row.isAgreementPLA == null,
  };
}
