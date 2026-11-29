import { PageScope } from "~/client/page-scope.js";
import { type ClientNamespace, PLATFORM_ROUTE_PERMISSION } from "~/import.js";
import { Guard, Shell } from "~/server/guard.js";
import { PlatformShardsScreen } from "./platform-shards.screen.js";

const MESSAGES = ["platform"] as const satisfies readonly ClientNamespace[];

// No prefetch: the node list is one row per physical node and the tenants under it are
// whichever node the first click expands, which this page cannot know.
export default async function Page() {
  const scope = await Guard.permission(PLATFORM_ROUTE_PERMISSION.shards);

  return (
    <PageScope state={await Guard.load(scope, [...Shell.PLATFORM, ...MESSAGES])}>
      <PlatformShardsScreen />
    </PageScope>
  );
}
