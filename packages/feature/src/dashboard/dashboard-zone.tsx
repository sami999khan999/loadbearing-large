"use client";

import { useSession } from "../auth/index.js";
import { useMemo } from "../client/import.js";
import { useMessages } from "../i18n/index.js";
import {
  Button,
  type CapabilitySet,
  EmptyState,
  type FlagKey,
  MemberQueries,
  type NavItem,
  type QueryRuntime,
  type ReactNode,
  useApiClient,
  WIDGET_COPY,
  WidgetMutations,
  type WidgetPreferencesDto,
  WidgetQueries,
  WidgetRegistry,
  ZONE_COPY,
  Zone,
  type ZoneWidgetKey,
} from "../import.js";
import { MemberCount } from "../member/index.js";
import { ModuleNav, type ModuleNavProps } from "../nav/index.js";
import { DISMISSAL, HiddenWidgetList, useWidgetPreferences, widgetFacts } from "../widget/index.js";

import {
  type DashboardWidgetKey,
  visibleWidgets,
  DASHBOARD_ZONE as ZONE,
} from "./dashboard-prefetch.js";

export interface DashboardZoneProps {
  // The nav card's menu and links, resolved by the route. Passed through, so the card
  // stays synchronous and the router stays out of this package.
  readonly nav: readonly NavItem[];
  readonly renderLink: ModuleNavProps["renderLink"];
}

interface DashboardWidget {
  readonly component: (props: DashboardZoneProps) => ReactNode;
}

function DashboardNav({ nav, renderLink }: DashboardZoneProps) {
  const { capabilities } = useSession();
  return <ModuleNav items={nav} capabilities={capabilities} renderLink={renderLink} />;
}

// Total over the zone, beside `DASHBOARD_PREFETCH`: a widget registered to it without an
// entry in both does not compile. Not exported, so nothing renders a card unasked.
const DASHBOARD_WIDGETS = {
  "core.module-nav": { component: DashboardNav },
  "member.count": { component: () => <MemberCount /> },
  "core.hidden-widgets": { component: () => <HiddenWidgetList zone={ZONE} /> },
} as const satisfies Record<DashboardWidgetKey, DashboardWidget>;

export function DashboardZone(props: DashboardZoneProps) {
  const { t } = useMessages("widget");
  const client = useApiClient();
  const { capabilities, flags } = useSession();
  const { ready, preferences } = useWidgetPreferences();
  const hide = WidgetMutations.useUpdatePreference(client);
  const keys = useMemo(
    () => visibleWidgets(capabilities, flags, preferences),
    [capabilities, flags, preferences],
  );

  // A Hide action only while the rollout is on for this org, and only on a card a person
  // may hide. The nav and the tray are required.
  const canHide = flags.has(DISMISSAL) && capabilities.can("core.widget.customize");
  if (!ready) return null;

  return (
    <Zone
      label={t(ZONE_COPY[ZONE])}
      items={keys.map((key) => {
        const Card = DASHBOARD_WIDGETS[key].component;
        const title = t(WIDGET_COPY[key]);
        const action =
          canHide && WidgetRegistry.instance.isDismissible(key) ? (
            <Button
              variant="ghost"
              aria-label={t("widget.hideCard", { title })}
              disabled={hide.isPending}
              onClick={() => hide.mutate({ widget: key, hidden: true })}
            >
              {t("widget.hide")}
            </Button>
          ) : undefined;
        return { key, title, content: <Card {...props} />, ...(action ? { action } : {}) };
      })}
      empty={<EmptyState title={t("widget.zone.empty")} />}
    />
  );
}
