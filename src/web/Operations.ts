import { getAgreementsStatus, type AgreementsStatus } from "./Agreements.js";
import type { AppTransferStatus } from "./AppTransfer.js";
import {
  assignments,
  type AssignmentLookup,
  type AssignmentProps,
  type AssignmentSummary,
} from "./Assignments.js";
import type { BusinessAgreement } from "./BusinessAgreements.js";
import { readDomains, updateDomains, type DomainProps, type DomainRecord } from "./DomainGraph.js";
import {
  identifiers,
  listBundleIds,
  type BundleRecord,
  type IdentifierKind,
  type IdentifierProps,
  type IdentifierRecord,
} from "./Identifiers.js";
import { WebFailure, type AppRecord, type AppRequest, type iris } from "./Iris.js";
import { keyManagement, type KeyApproval, type KeyProps } from "./KeyManagement.js";
import { listKeys, type KeyKind, type KeyRecord } from "./Keys.js";
import type { Portal } from "./Portal.js";
import { websitePushApi, type WebsitePushProps, type WebsitePushRecord } from "./WebsitePushApi.js";

// No arbitrary portal URLs, key downloads, private material or revocations cross the socket.
export type WebRequest =
  | AppRequest
  | { operation: "getAppTransferStatus"; appId: string }
  | { operation: "listWebsitePushIds" }
  | { operation: "getWebsitePushId"; id: string }
  | { operation: "createWebsitePushId"; props: WebsitePushProps }
  | { operation: "getAgreementsStatus" | "listBusinessAgreements" }
  | { operation: "listBundleIds" }
  | { operation: "getServiceIdDomains"; serviceId: string }
  | { operation: "updateServiceIdDomains"; props: DomainProps; expectedRevision: string }
  | { operation: "findManagedKey" | "createKey"; props: KeyProps }
  | { operation: "listKeys"; kind: KeyKind }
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
  const keys = keyManagement(api, portal, approveKey);
  const registry = portal && identifiers(portal);
  const links = portal && assignments(portal);
  return async (request: WebRequest, teamId?: string, signal?: AbortSignal): Promise<WebResult> => {
    switch (request.operation) {
      case "findManagedKey":
      case "createKey": {
        const { props } = request;
        if (
          (props.kind === "apnsKey" || props.kind === "signInKey") &&
          (!portal || teamId !== portal.teamId)
        )
          throw new WebFailure("Confirm the Developer team with --developer before managing keys.");
        const keyId =
          request.operation === "findManagedKey"
            ? await keys.find(props)
            : await keys.create(props, signal);
        if (keyId !== null && !/^[a-zA-Z0-9]{1,32}$/u.test(keyId))
          throw new WebFailure("Invalid Apple key ID.");
        return { keyId };
      }
      case "getAppTransferStatus":
        return api.transferStatus(request.appId);
      case "listBusinessAgreements":
        return listBusinessAgreements();
      case "find":
      case "get":
      case "create":
        return api.app(request, permissions.createApps);
      case "listKeys":
        if (request.kind === "apiKey") return listKeys(request.kind, undefined, api.getKeyPage);
        break;
    }
    if (!portal || !registry || !links || teamId !== portal.teamId) {
      throw new WebFailure(
        "Use apple-web login --developer and set teamId to the confirmed Developer Program team ID.",
      );
    }
    switch (request.operation) {
      case "listKeys":
        return listKeys(request.kind, portal, api.getKeyPage);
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
