import { PageScope } from "~/client/page-scope.js";
import { AnalyticsQueries, type ClientNamespace } from "~/import.js";
import { Guard, Shell } from "~/server/guard.js";
import { AnalyticsScreen } from "./analytics.screen.js";

const MESSAGES = ["analytics"] as const satisfies readonly ClientNamespace[];

// Behind the key the procedure is gated on. The thirty-day read is prefetched, never
// ensured: an unreachable store must leave the panel its own "could not be loaded" (`CR.45`).
export default async function Page() {
  const scope = await Guard.permission("analytics.activity.read");
  const state = await Guard.load(
    scope,
    [...Shell.AUTHENTICATED, ...MESSAGES],
    [() => scope.queryClient.prefetchQuery(AnalyticsQueries.activity(scope.api, 30))],
  );

  return (
    <PageScope state={state}>
      <AnalyticsScreen />
    </PageScope>
  );
}
