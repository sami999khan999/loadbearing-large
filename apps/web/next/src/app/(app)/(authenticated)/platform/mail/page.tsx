import { PageScope } from "~/client/page-scope.js";
import { type ClientNamespace, PLATFORM_ROUTE_PERMISSION } from "~/import.js";
import { Guard, Shell } from "~/server/guard.js";
import { PlatformMailScreen } from "./platform-mail.screen.js";

const MESSAGES = ["platform"] as const satisfies readonly ClientNamespace[];

// No prefetch: the list waits for an organization id, and the first one is the reader's.
export default async function Page() {
  const scope = await Guard.permission(PLATFORM_ROUTE_PERMISSION.mail);

  return (
    <PageScope state={await Guard.load(scope, [...Shell.PLATFORM, ...MESSAGES])}>
      <PlatformMailScreen />
    </PageScope>
  );
}
