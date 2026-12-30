import * as Web from '@luxass/alchemy-app-store-connect/web';
import { inMemoryState } from 'alchemy';
import { AdoptPolicy } from 'alchemy/AdoptPolicy';
import * as Plan from 'alchemy/Plan';
import * as Stack from 'alchemy/Stack';
import { Stage } from 'alchemy/Stage';
import { Effect } from 'effect';

const identifier = process.argv[2]?.trim();
if (!identifier || process.argv.length !== 3) {
  console.error('Usage: node examples/web-plan.mjs <existing-services-identifier>');
  process.exit(1);
}

const preview = Effect.gen(function* () {
  const stack = yield* Stack.make({
    name: 'AppleWebPreview', providers: Web.providers(), state: inMemoryState(),
  })(Effect.gen(function* () {
    // Use the registered name rather than proposing a rename during adoption.
    const existing = Web.ServiceId.lookup({ identifier });
    const service = yield* Web.ServiceId('SignIn', { identifier, name: existing.name });
    return { id: service.id };
  }));
  const plan = yield* Effect.provide(Plan.make(stack), stack.services);
  const action = plan.resources.SignIn.action;
  console.log(`SignIn (Web.ServiceId): ${action}`);
  if (action !== 'adopted') {
    console.error('Expected an existing Services ID. Check the identifier and selected team.');
    process.exitCode = 1;
  }
  console.log('Preview only. No changes applied or state saved.');
});

await Effect.runPromise(preview.pipe(
  Effect.provideService(Stage, 'preview'),
  Effect.provideService(AdoptPolicy, true),
  Effect.scoped,
));
