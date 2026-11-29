import { PageScope } from "~/client/page-scope.js";
import {
  CapabilitySet,
  NotificationQueries,
  type ReactNode,
  StaticContentSource,
  WidgetRegistry,
  widgetFacts,
} from "~/import.js";
import { Guard, Shell } from "~/server/guard.js";
import { AppShellScreen } from "./app-shell.screen.js";

// The one place that says every page under `(app)` has a header and a sidebar. The guard
// here is not the gate — a layout is kept across navigations — so each page guards too.
export default async function Layout({ children }: { children: ReactNode }) {
  const scope = await Guard.session();
  const content = new StaticContentSource();

  // The registry's answer for the same widget `<Widget>` renders, so a member who cannot
  // see the bell issues no count query rather than one the procedure refuses.
  const bell = WidgetRegistry.instance.visibilityOf(
    "notification.bell",
    widgetFacts(CapabilitySet.from(scope.session.capabilities), scope.session.flags),
  );

  // The menu is content, so it is loaded like content. All in parallel.
  const [state, nav, logo] = await Promise.all([
    Guard.load(
      scope,
      Shell.AUTHENTICATED,
      bell === "visible"
        ? [() => scope.queryClient.ensureQueryData(NotificationQueries.unreadCount(scope.api))]
        : [],
    ),
    content.nav(),
    content.media("brand.logo"),
  ]);

  return (
    <PageScope state={state}>
      <AppShellScreen nav={nav} logo={logo}>
        {children}
      </AppShellScreen>
    </PageScope>
  );
}
