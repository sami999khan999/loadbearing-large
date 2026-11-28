import { PageScope } from "~/client/page-scope.js";
import { type ClientNamespace, PLATFORM_ROUTE_PERMISSION } from "~/import.js";
import { Guard, Shell } from "~/server/guard.js";
import { PlatformStorageScreen } from "./platform-storage.screen.js";

const MESSAGES = ["platform"] as const satisfies readonly ClientNamespace[];

// No prefetch: the list takes a filter the page does not know, so a prefetch would warm a
// page the first render replaces.
export default async function Page() {
  const scope = await Guard.permission(PLATFORM_ROUTE_PERMISSION.storage);

  return (
    <PageScope state={await Guard.load(scope, [...Shell.PLATFORM, ...MESSAGES])}>
      <PlatformStorageScreen />
    </PageScope>
  );
}
