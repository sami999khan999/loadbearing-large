import { PageScope } from "~/client/page-scope.js";
import { type ClientNamespace, PLATFORM_ROUTE_PERMISSION, PlatformQueries } from "~/import.js";
import { Guard, Shell } from "~/server/guard.js";
import { PlatformAnalyticsScreen } from "./platform-analytics.screen.js";

const MESSAGES = ["platform"] as const satisfies readonly ClientNamespace[];

// Read on the page, manage around the editor. The retention read is **not** prefetched:
// it is gated on `platform.retention.read`, which this page does not require.
export default async function Page() {
  const scope = await Guard.permission(PLATFORM_ROUTE_PERMISSION.analytics);
  const state = await Guard.load(
    scope,
    [...Shell.PLATFORM, ...MESSAGES],
    [
      () => scope.queryClient.ensureQueryData(PlatformQueries.projection(scope.api)),
      () => scope.queryClient.ensureQueryData(PlatformQueries.policy(scope.api)),
      () => scope.queryClient.ensureQueryData(PlatformQueries.assistantUsage(scope.api, 30)),
    ],
  );

  return (
    <PageScope state={state}>
      <PlatformAnalyticsScreen />
    </PageScope>
  );
}
