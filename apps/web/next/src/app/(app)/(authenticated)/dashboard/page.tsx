import { PageScope } from "~/client/page-scope.js";
import {
  CapabilitySet,
  type ClientNamespace,
  prefetchDashboard,
  StaticContentSource,
} from "~/import.js";
import { Guard, Shell } from "~/server/guard.js";
import { DashboardScreen } from "./dashboard.screen.js";

// `nav` for the heading and the nav card, `widget` for every card's title.
const MESSAGES = ["nav", "widget"] as const satisfies readonly ClientNamespace[];

// The cards are the registry's, and a card the viewer cannot see is neither prefetched here
// nor mounted below.
export default async function Page() {
  const scope = await Guard.session();
  const [state, nav] = await Promise.all([
    Guard.load(
      scope,
      [...Shell.AUTHENTICATED, ...MESSAGES],
      [
        () =>
          prefetchDashboard(
            scope.queryClient,
            scope.api,
            CapabilitySet.from(scope.session.capabilities),
            scope.session.flags,
          ),
      ],
    ),
    new StaticContentSource().nav(),
  ]);

  return (
    <PageScope state={state}>
      <DashboardScreen nav={nav} />
    </PageScope>
  );
}
