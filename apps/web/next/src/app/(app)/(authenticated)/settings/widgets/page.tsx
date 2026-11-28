import { PageScope } from "~/client/page-scope.js";
import { type ClientNamespace, DISMISSAL, WidgetQueries } from "~/import.js";
import { Guard, Shell } from "~/server/guard.js";
import { WidgetSettingsScreen } from "./widget-settings.screen.js";

const MESSAGES = ["widget"] as const satisfies readonly ClientNamespace[];

// An admin's page: which cards everyone in the org sees. Gated on the manage key; the form
// itself says the rollout is not on when the flag is off, rather than the page hiding.
export default async function Page() {
  const scope = await Guard.permission("widget.default.manage");
  const state = await Guard.load(
    scope,
    [...Shell.AUTHENTICATED, ...MESSAGES],
    scope.session.flags.includes(DISMISSAL)
      ? [() => scope.queryClient.ensureQueryData(WidgetQueries.preferences(scope.api))]
      : [],
  );

  return (
    <PageScope state={state}>
      <WidgetSettingsScreen />
    </PageScope>
  );
}
