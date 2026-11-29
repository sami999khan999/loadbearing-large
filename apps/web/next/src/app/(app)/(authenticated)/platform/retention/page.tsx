import { PageScope } from "~/client/page-scope.js";
import { type ClientNamespace, PLATFORM_ROUTE_PERMISSION, PlatformQueries } from "~/import.js";
import { Guard, Shell } from "~/server/guard.js";
import { PlatformRetentionScreen } from "./platform-retention.screen.js";

const MESSAGES = ["platform"] as const satisfies readonly ClientNamespace[];

// Read on the page, manage around the editor: seeing how long data is kept is an
// operational question, and shortening it destroys rows on the next run.
export default async function Page() {
  const scope = await Guard.permission(PLATFORM_ROUTE_PERMISSION.retention);
  const state = await Guard.load(
    scope,
    [...Shell.PLATFORM, ...MESSAGES],
    [() => scope.queryClient.ensureQueryData(PlatformQueries.retention(scope.api))],
  );

  return (
    <PageScope state={state}>
      <PlatformRetentionScreen />
    </PageScope>
  );
}
