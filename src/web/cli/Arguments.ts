import type { Permissions } from "../session/Operations.js";
import { WebFailure } from "../WebAccount.js";

export const help = `Usage: apple-web login [--persist] [--allow-app-creation] [--developer [--debug] [--allow-identifier-creation] [--allow-assignments] [--allow-service-id-domains]] [-- command ...]
       apple-web status | logout | native-logout
       apple-web app-transfer-status
       apple-web agreements-status | download-agreement | accept-agreements
       apple-web business-agreements | accept-business-agreement
       apple-web check [--developer [--details]]
       apple-web login [--developer] --allow-key-creation
       apple-web create-team-key | download-team-key | revoke-team-key
       apple-web create-individual-key | revoke-individual-key
       apple-web create-apns-key | download-apns-key | revoke-apns-key
       apple-web create-sign-in-key | download-sign-in-key | revoke-sign-in-key
       apple-web delete-website-push-id

Login opens a temporary Chrome or Chromium window. Sign in directly with Apple.
Check uses the running session and prints counts, not resource names or key IDs.
Login is read-only by default. Keep this terminal open or run a trusted command after --.
--persist reuses a dedicated local browser profile. Status checks local storage, not Apple.
Logout removes that profile after login stops. It does not revoke sessions at Apple.
Use a second terminal for key deployments. Confirm each creation in this terminal.
Keys are saved once to an existing private directory (0700). Never share .p8 files.`;

const developerFlags = [
  "--debug",
  "--allow-identifier-creation",
  "--allow-assignments",
  "--allow-service-id-domains",
];
const loginFlags = new Set([
  "--developer",
  "--persist",
  "--allow-key-creation",
  "--allow-app-creation",
  ...developerFlags,
]);

function validateFlags(command: string, flags: string[], child?: string[]) {
  if (
    flags.includes("--allow-key-creation") &&
    (child || flags.some((flag) => flag !== "--developer" && flag !== "--allow-key-creation"))
  )
    throw new WebFailure(
      "Use a separate login terminal with --allow-key-creation and optionally --developer. No child commands or other permissions.",
    );
  const developer = flags.includes("--developer");
  if (command === "check") {
    if (
      flags.some((flag) => flag !== "--developer" && flag !== "--details") ||
      (flags.length > 0 && !developer)
    )
      throw new WebFailure(help);
  } else if (command === "login") {
    if (
      flags.some((flag) => !loginFlags.has(flag) || (!developer && developerFlags.includes(flag)))
    )
      throw new WebFailure(help);
  } else if (flags.length > 0) throw new WebFailure(help);
}

function loginPermissions(flags: string[]): Permissions {
  return {
    createApps: flags.includes("--allow-app-creation"),
    createIdentifiers: flags.includes("--allow-identifier-creation"),
    addAssignments: flags.includes("--allow-assignments"),
    replaceDomains: flags.includes("--allow-service-id-domains"),
  };
}

export function parseWebArguments(args: string[]) {
  const separator = args.indexOf("--");
  const [command = "", ...flags] = separator < 0 ? args : args.slice(0, separator);
  const child = separator < 0 ? undefined : args.slice(separator + 1);
  if (child && (command !== "login" || !(child[0] ?? ""))) throw new WebFailure(help);
  if (!command || command === "--help") return { command: "--help" } as const;
  if (command === "download-individual-key")
    throw new WebFailure(
      "Individual keys are generated locally. Apple does not have a private copy.",
    );
  validateFlags(command, flags, child);
  if (command === "status" || command === "native-logout") return { command } as const;
  const program = ["agreements-status", "download-agreement", "accept-agreements"].includes(
    command,
  );
  const business = command === "business-agreements" || command === "accept-business-agreement";
  const keyCommand = /^(create|download|revoke)-(team|individual|apns|sign-in)-key$/u.exec(command);
  const developerKey = keyCommand?.[2] === "apns" || keyCommand?.[2] === "sign-in";
  const deleteWebsitePush = command === "delete-website-push-id";
  if (
    !business &&
    !program &&
    !deleteWebsitePush &&
    !keyCommand &&
    !["login", "check", "logout", "app-transfer-status"].includes(command)
  )
    throw new WebFailure(help);
  return {
    command,
    child,
    flags,
    program,
    business,
    keyCommand,
    developerKey,
    deleteWebsitePush,
    developer: program || deleteWebsitePush || flags.includes("--developer") || developerKey,
    allowKeyCreation: flags.includes("--allow-key-creation"),
    persist: flags.includes("--persist"),
    permissions: loginPermissions(flags),
  };
}

export type InteractiveOptions = Extract<ReturnType<typeof parseWebArguments>, { flags: string[] }>;
