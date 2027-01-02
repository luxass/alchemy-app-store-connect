import { Data } from "effect";

import { getAgreementsStatus, type AgreementsStatus } from "../agreements/Agreements.js";
import type { BusinessAgreement } from "../agreements/BusinessAgreements.js";
import type { AppTransferStatus } from "../apps/AppTransfer.js";
import {
  assignments,
  type AssignmentLookup,
  type AssignmentProps,
  type AssignmentSummary,
} from "../identifiers/Assignments.js";
import {
  readDomains,
  updateDomains,
  type DomainProps,
  type DomainRecord,
} from "../identifiers/DomainGraph.js";
import {
  identifiers,
  listBundleIds,
  type BundleRecord,
  type IdentifierKind,
  type IdentifierProps,
  type IdentifierRecord,
} from "../identifiers/Identifiers.js";
import {
  websitePushApi,
  type WebsitePushProps,
  type WebsitePushRecord,
} from "../identifiers/WebsitePushApi.js";
import { WebFailure, type AppRecord, type AppRequest, type iris } from "../Iris.js";
import { keyManagement, type KeyApproval, type KeyProps } from "../keys/KeyManagement.js";
import { listKeys, type KeyKind, type KeyRecord } from "../keys/Keys.js";
import type { Portal } from "../Portal.js";

export class AppleWebError extends Data.TaggedError("AppleWebError")<{ message: string }> {}

// No arbitrary portal URLs, key downloads, private material or revocations cross the socket.
export type WebRequest =
  | AppRequest
  | DeveloperRequest
  | { operation: "getAppTransferStatus"; appId: string }
  | { operation: "listBusinessAgreements" }
  | { operation: "findManagedKey"; props: KeyProps }
  | { operation: "createKey"; props: KeyProps }
  | { operation: "listKeys"; kind: KeyKind };

type DeveloperRequest =
  | { operation: "listWebsitePushIds" }
  | { operation: "getWebsitePushId"; id: string }
  | { operation: "createWebsitePushId"; props: WebsitePushProps }
  | { operation: "getAgreementsStatus" }
  | { operation: "listBundleIds" }
  | { operation: "getServiceIdDomains"; serviceId: string }
  | { operation: "updateServiceIdDomains"; props: DomainProps; expectedRevision: string }
  | { operation: "listIdentifiers"; kind: IdentifierKind }
  | { operation: "createIdentifier"; kind: IdentifierKind; props: IdentifierProps }
  | { operation: "inspectAssignments"; bundleId: string }
  | { operation: "listAssignments"; props: AssignmentLookup }
  | { operation: "hasAssignment" | "addAssignment"; props: AssignmentProps };

export type WebResult =
  | AppRecord
  | AppTransferStatus
  | AgreementsStatus
  | BusinessAgreement[]
  | DomainRecord
  | WebsitePushRecord
  | WebsitePushRecord[]
  | BundleRecord[]
  | IdentifierRecord[]
  | IdentifierRecord
  | KeyRecord[]
  | AssignmentProps[]
  | AssignmentSummary[]
  | boolean
  | { keyId: string | null }
  | undefined;

export interface Permissions {
  createApps: boolean;
  createIdentifiers: boolean;
  addAssignments: boolean;
  replaceDomains: boolean;
}

export function webOperations(
  api: ReturnType<typeof iris>,
  portal: Portal | undefined,
  permissions: Permissions,
  listBusinessAgreements: () => Promise<BusinessAgreement[]>,
  approveKey?: KeyApproval,
) {
  const { find: findManagedKey, create: createKey } = keyManagement(api, portal, approveKey);
  const developer = portal && developerOperations(portal, permissions);
  return async (request: WebRequest, teamId?: string, signal?: AbortSignal): Promise<WebResult> => {
    const op = request.operation;
    if (op === "findManagedKey" || op === "createKey") {
      const { props } = request;
      if (
        (props.kind === "apnsKey" || props.kind === "signInKey") &&
        (!portal || teamId !== portal.teamId)
      )
        throw new WebFailure("Confirm the Developer team with --developer before managing keys.");
      const keyId =
        op === "findManagedKey" ? await findManagedKey(props) : await createKey(props, signal);
      if (keyId !== null && !/^[a-zA-Z0-9]{1,32}$/u.test(keyId))
        throw new WebFailure("Invalid Apple key ID.");
      return { keyId };
    }
    if (op === "getAppTransferStatus") return api.transferStatus(request.appId);
    if (op === "listBusinessAgreements") return listBusinessAgreements();
    if (op === "find" || op === "get" || op === "create")
      return api.app(request, permissions.createApps);
    if (op === "listKeys" && request.kind === "apiKey")
      return listKeys(request.kind, undefined, api.getKeyPage);
    if (!portal || !developer || teamId !== portal.teamId) {
      throw new WebFailure(
        "Use apple-web login --developer and set teamId to the confirmed Developer Program team ID.",
      );
    }
    if (op === "listKeys") return listKeys(request.kind, portal, api.getKeyPage);
    return developer(request);
  };
}

function developerOperations(portal: Portal, permissions: Permissions) {
  const registry = identifiers(portal);
  const links = assignments(portal);
  return async (request: DeveloperRequest): Promise<WebResult> => {
    switch (request.operation) {
      case "listWebsitePushIds":
        return websitePushApi(portal).list();
      case "getWebsitePushId":
        return websitePushApi(portal).get(request.id);
      case "createWebsitePushId":
        if (!permissions.createIdentifiers)
          throw new WebFailure("Website Push ID creation requires --allow-identifier-creation.");
        return websitePushApi(portal).create(request.props);
      case "getAgreementsStatus":
        return getAgreementsStatus(portal);
      case "listBundleIds":
        return listBundleIds(portal);
      case "getServiceIdDomains":
        return readDomains(portal, request.serviceId);
      case "updateServiceIdDomains":
        if (!permissions.replaceDomains)
          throw new WebFailure("Domain replacement requires --allow-service-id-domains.");
        if (typeof request.expectedRevision !== "string" || !request.expectedRevision)
          throw new WebFailure("Read the Services ID before updating it.");
        return updateDomains(portal, request.props, request.expectedRevision);
      case "listIdentifiers":
        return registry.list(request.kind);
      case "createIdentifier":
        if (!permissions.createIdentifiers)
          throw new WebFailure("Identifier creation requires --allow-identifier-creation.");
        return registry.create(request.kind, request.props);
      case "inspectAssignments":
        return links.inspect(request.bundleId);
      case "listAssignments":
        return links.list(request.props);
      case "hasAssignment":
        return links.has(request.props);
      case "addAssignment":
        if (!permissions.addAssignments)
          throw new WebFailure("Adding capability assignments requires --allow-assignments.");
        await links.add(request.props);
        return true;
      default:
        throw new WebFailure("Unsupported web operation.");
    }
  };
}
