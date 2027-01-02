import type { AppleTransport } from "./Browser.js";
import { checkAccount, webAccount, WebFailure, type WebAccount } from "./Iris.js";

export interface BusinessAgreement {
  contractId: string;
  contractDisplayName: string;
  configId: string;
  configVersion?: number;
  configIsLatestVersion?: boolean;
  isInEffect?: boolean;
  status: string;
  availableNewContractConfigId?: string;
  availableNewConfigLocales: string[];
  legalEntityId: string;
  readyForSignAgreement: boolean;
  offersAcceptance: boolean;
}

function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw new WebFailure("Invalid Business agreement response.");
  return value as Record<string, unknown>;
}

function text(value: unknown) {
  if (value == null) return "";
  if (typeof value !== "string") throw new WebFailure("Invalid Business agreement field.");
  return value;
}

function strings(value: unknown): string[] {
  if (value == null) return [];
  if (!Array.isArray(value)) throw new WebFailure("Invalid Business agreement list.");
  return value.map(text);
}

function pathId(value: string) {
  if (!/^[A-Za-z0-9_-]+$/u.test(value))
    throw new WebFailure("Invalid Business agreement identifier.");
  return value;
}

function agreement(value: unknown): BusinessAgreement {
  const row = record(value);
  const entity = record(row.legalEntity ?? {});
  const actions = strings(record(row.applicableActions ?? {}).view);
  return {
    contractId: text(row.contractId),
    contractDisplayName: text(row.contractDisplayName),
    configId: text(row.configId),
    status: text(row.status),
    configVersion:
      typeof row.configVersion === "number" && Number.isSafeInteger(row.configVersion)
        ? row.configVersion
        : undefined,
    configIsLatestVersion:
      typeof row.configIsLatestVersion === "boolean" ? row.configIsLatestVersion : undefined,
    isInEffect: typeof row.isInEffect === "boolean" ? row.isInEffect : undefined,
    availableNewContractConfigId:
      row.availableNewContractConfigId == null ? undefined : text(row.availableNewContractConfigId),
    availableNewConfigLocales: strings(row.availableNewConfigLocales),
    legalEntityId: text(entity.legalEntityId),
    readyForSignAgreement: entity.readyForSignAgreement === true,
    offersAcceptance:
      actions.includes("ITC.ATB.Agmnt.Action.view.AgreeToTerms") ||
      actions.includes("ITC.ATB.Agmnt.Action.view.RenewAgreement"),
  };
}

function verifyTerms(value: unknown, provider: string, config: string, locale: string) {
  const { data, constraints, messages } = record(value);
  const terms = record(data);
  if (
    terms.contractConfigId !== config ||
    terms.providerPublicId !== provider ||
    terms.selectedLocaleCode !== locale ||
    terms.agreeToTerms !== false ||
    typeof terms.agreeToFamilyShare !== "boolean" ||
    (messages != null && (!Array.isArray(messages) || messages.length !== 0))
  )
    throw new WebFailure("Review the updated terms in App Store Connect Business.");
  const fields = record(constraints);
  for (const [key, constraint] of Object.entries(fields)) {
    const field = record(constraint);
    if (
      (key !== "$[0].agreeToTerms" && key !== "$[0].agreeToFamilyShare") ||
      key !== "$[0]." + text(field.attributeName) ||
      field.isEditable !== true
    )
      throw new WebFailure("Unsupported Business agreement consent. Review it in Apple's UI.");
  }
  if (record(fields["$[0].agreeToTerms"]).required !== true)
    throw new WebFailure("Missing required agreement consent.");
}

export function businessAgreements(browser: AppleTransport, account: WebAccount) {
  let provider: string | undefined;
  async function call(path: string, consent?: { agreeToTerms: true; agreeToFamilyShare: true }) {
    // Business uses the public ID paired with the confirmed numeric provider in Olympus.
    const session = await browser.call("/olympus/v1/session");
    if (session.status !== 200) throw new WebFailure("Sign in to App Store Connect again.");
    checkAccount(account, webAccount(session.result));
    const current = pathId(text(record(session.result).publicProviderId));
    provider ??= current;
    if (current !== provider) throw new WebFailure("Business provider changed. Sign in again.");
    const url = `/WebObjects/iTunesConnect.woa/ra/v1/contentProviders/${provider}${path}`;
    const { status, result } = await browser.call(url, consent ? "POST" : "GET", consent);
    if (status < 200 || status >= 300)
      throw new WebFailure(
        "Cannot access Business agreements. Check your role and sign in again with two-factor authentication.",
      );
    return result;
  }
  async function list() {
    const { agreements } = record(record(await call("/agreements")).data);
    if (!Array.isArray(agreements)) throw new WebFailure("Missing Business agreements.");
    return agreements.map(agreement);
  }
  async function inspect(config: string) {
    const matches = (await list()).filter((row) => row.availableNewContractConfigId === config);
    const target = matches[0];
    if (
      matches.length !== 1 ||
      !target?.contractId ||
      !target.legalEntityId ||
      !target.readyForSignAgreement ||
      target.configIsLatestVersion !== false ||
      !target.configId ||
      target.configId === config ||
      !target.offersAcceptance
    )
      throw new WebFailure(
        "Expected one eligible update for an existing contract. Review App Store Connect Business.",
      );
    const locale = pathId(target.availableNewConfigLocales[0] || "en-US");
    const terms = `/agreementTerms/${config}/locales/${locale}`;
    const response = await call(terms);
    if (!provider) throw new WebFailure("Missing Business provider.");
    verifyTerms(response, provider, config, locale);
    return {
      contract: target.contractId,
      name: target.contractDisplayName,
      entity: pathId(target.legalEntityId),
      terms,
      locale,
      current: target.configId,
    };
  }
  async function accept(ask: (prompt: string) => Promise<string>) {
    const config = pathId(await ask("Outstanding Business contract configuration ID: "));
    const target = await inspect(config);
    const phrase = `ACCEPT ${account.providerId} ${config} FAMILY SHARING`;
    if (
      (await ask(
        `Legal action: confirm you reviewed ${JSON.stringify(target.name)} (${target.locale}, entity ${target.entity}) in App Store Connect Business and agree to both the terms and Family Sharing. Type ${phrase}: `,
      )) !== phrase
    )
      throw new WebFailure("Business agreement acceptance not confirmed.");
    if (JSON.stringify(await inspect(config)) !== JSON.stringify(target))
      throw new WebFailure("Business agreement changed. Review the new terms.");
    try {
      await call(`/legalEntities/${target.entity}${target.terms}`, {
        agreeToTerms: true,
        agreeToFamilyShare: true,
      });
      const verified = (await list()).filter(
        (row) => row.configId === config && row.legalEntityId === target.entity,
      );
      const row = verified[0];
      if (
        verified.length === 1 &&
        row?.configIsLatestVersion &&
        row.isInEffect &&
        row.availableNewContractConfigId === "" &&
        row.contractId &&
        row.configVersion != null &&
        row.status
      )
        return { contractId: row.contractId, configId: config, status: row.status, verified: true };
    } catch {
      // A transport failure does not imply the legal action failed. Never replay it.
    }
    throw new WebFailure(
      "Business acceptance is unverified. Check Business agreements before retrying. Apple may require a fresh two-factor sign-in.",
    );
  }
  return { list, accept };
}
