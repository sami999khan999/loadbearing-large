import {
  type CapabilitySet,
  type FlagKey,
  MemberQueries,
  type QueryRuntime,
  type WidgetPreferencesDto,
  WidgetQueries,
  WidgetRegistry,
  type ZoneWidgetKey,
} from "../import.js";
import { DISMISSAL, widgetFacts } from "../widget/index.js";

// The dashboard's server half, apart from its components so a server component can call
// it: a `"use client"` file's exports are only references there.
export const DASHBOARD_ZONE = "dashboard.main";

export type DashboardWidgetKey = ZoneWidgetKey<typeof DASHBOARD_ZONE>;

type Prefetch = (
  queryClient: QueryRuntime["queryClient"],
  client: QueryRuntime["apiClient"],
) => Promise<unknown>;

// The count's page: `limit: 1`, because only `total` is read.
const MEMBER_PAGE = { limit: 1, offset: 0 } as const;

// What each card reads, fetched before it renders. Null for a card that reads nothing.
const DASHBOARD_PREFETCH = {
  "core.module-nav": null,
  "member.count": (queryClient, client) =>
    queryClient.ensureQueryData(MemberQueries.list(client, MEMBER_PAGE)),
  "core.hidden-widgets": null,
} as const satisfies Record<DashboardWidgetKey, Prefetch | null>;

const isDashboardWidget = (key: string): key is DashboardWidgetKey =>
  Object.hasOwn(DASHBOARD_PREFETCH, key);

// Visible ones only, in the registry's order. A hidden card is never mounted, so it never
// issues its query: hiding is not a `display: none`.
export function visibleWidgets(
  capabilities: CapabilitySet,
  flags: Iterable<FlagKey>,
  preferences: WidgetPreferencesDto | undefined,
): readonly DashboardWidgetKey[] {
  const facts = widgetFacts(capabilities, flags, preferences ? { preferences } : {});
  return WidgetRegistry.instance
    .forZone(DASHBOARD_ZONE)
    .filter(isDashboardWidget)
    .filter((key) => WidgetRegistry.instance.visibilityOf(key, facts) === "visible");
}

// The route's half: the same visibility the zone will compute, preferences included, so a
// hidden card's query is never issued ahead of a render that will not mount it.
export async function prefetchDashboard(
  queryClient: QueryRuntime["queryClient"],
  client: QueryRuntime["apiClient"],
  capabilities: CapabilitySet,
  flags: Iterable<FlagKey>,
): Promise<void> {
  const on = new Set(flags);
  const preferences = on.has(DISMISSAL)
    ? await queryClient.ensureQueryData(WidgetQueries.preferences(client))
    : undefined;

  await Promise.all(
    visibleWidgets(capabilities, on, preferences).map((key) => {
      const prefetch: Prefetch | null = DASHBOARD_PREFETCH[key];
      return prefetch ? prefetch(queryClient, client) : Promise.resolve();
    }),
  );
}
