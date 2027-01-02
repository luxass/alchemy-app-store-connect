import { log } from "node:console";

import { Effect } from "effect";

import type { IdentifierRecord } from "../identifiers/Identifiers.js";
import { webClient, type AppleWebError } from "../session/Session.js";
import { webAccount, WebFailure } from "../WebAccount.js";
import type { Ask } from "./Terminal.js";

const count = (rows: readonly unknown[]) => String(rows.length);

function accessInspector(signal: AbortSignal) {
  return function inspect<T>(
    label: string,
    read: Effect.Effect<T, AppleWebError>,
    describe: (value: T) => string,
  ) {
    signal.throwIfAborted();
    return Effect.runPromise(
      read.pipe(
        Effect.match({
          onSuccess: (value) => {
            log(label + ": " + describe(value));
            return value;
          },
          onFailure: (error) => {
            console.error(label + ": " + error.message);
            process.exitCode = 1;
          },
        }),
      ),
      { signal },
    );
  };
}

// Resolve only the requested identifiers. Do not query every app or print callback URLs.
async function checkDetails(
  client: ReturnType<typeof webClient>,
  inspect: ReturnType<typeof accessInspector>,
  ask: Ask,
  services: IdentifierRecord[],
  bundles: IdentifierRecord[],
) {
  if (services.length > 0) {
    const identifier = await ask("Services ID identifier to check (Enter to skip): ");
    if (identifier) {
      const service = services.find((item) => item.identifier === identifier);
      if (service) {
        await inspect(
          "Sign in with Apple",
          client.getServiceIdDomains(service.id),
          (value) => value.domains.length + " domains, " + value.returnUrls.length + " return URLs",
        );
      } else {
        console.error("Services ID not found in this team.");
        process.exitCode = 1;
      }
    }
  }
  if (bundles.length === 0) return;
  const identifier = await ask("Bundle identifier to check (Enter to skip): ");
  if (!identifier) return;
  const matches = bundles.filter((item) => item.identifier === identifier);
  if (matches.length !== 1)
    throw new WebFailure("Expected one matching bundle identifier in this team.");
  await inspect("Bundle capabilities", client.inspectAssignments(matches[0]!.id), (rows) =>
    rows
      .map((row) => {
        const status = row.enabled ? String(row.count) : "not enabled";
        return (
          row.kind + " links: " + status + (row.exact ? "" : " (observed only; total unverified)")
        );
      })
      .join("; "),
  );
}

export async function checkAccess(
  developer: boolean,
  details: boolean,
  ask: Ask,
  signal: AbortSignal,
) {
  if (!(process.env.APPLE_WEB_SOCKET ?? ""))
    throw new WebFailure("Set APPLE_WEB_SOCKET from the running login terminal.");
  const account = await ask("Apple Account email from login: ");
  const providerId = Number(await ask("Numeric App Store Connect provider ID: "));
  const teamId = developer ? await ask("Developer Program team ID: ") : undefined;
  if (developer && !/^[A-Z0-9]{10}$/u.test(teamId ?? ""))
    throw new WebFailure("Expected a 10-character Developer Program team ID.");
  const client = webClient({ ...webAccount({ account, providerId }), teamId });
  const inspect = accessInspector(signal);
  await inspect("Team API keys", client.listKeys("apiKey"), count);
  if (!developer) return;
  const bundles = await inspect("Bundle IDs", client.listBundleIds(), count);
  await inspect("App Groups", client.listIdentifiers("appGroup"), count);
  await inspect("Website Push IDs", client.listWebsitePushIds(), count);
  const services = await inspect("Services IDs", client.listIdentifiers("serviceId"), count);
  await inspect("iCloud containers", client.listIdentifiers("iCloudContainer"), count);
  await inspect("APNs keys", client.listKeys("apnsKey"), count);
  await inspect("Sign in with Apple keys", client.listKeys("signInKey"), count);
  if (details) await checkDetails(client, inspect, ask, services ?? [], bundles ?? []);
}
