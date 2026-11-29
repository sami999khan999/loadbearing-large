import { PageScope } from "~/client/page-scope.js";
import { type ClientNamespace, PLATFORM_ROUTE_PERMISSION } from "~/import.js";
import { Guard, Shell } from "~/server/guard.js";
import { PlatformWorkersScreen } from "./platform-workers.screen.js";

const MESSAGES = ["platform"] as const satisfies readonly ClientNamespace[];

// No prefetch: the read is polled every three seconds once mounted, and a prefetched
// copy would be stale before the first paint mattered.
export default async function Page() {
  const scope = await Guard.permission(PLATFORM_ROUTE_PERMISSION.workers);

  return (
    <PageScope state={await Guard.load(scope, [...Shell.PLATFORM, ...MESSAGES])}>
      <PlatformWorkersScreen />
    </PageScope>
  );
}
