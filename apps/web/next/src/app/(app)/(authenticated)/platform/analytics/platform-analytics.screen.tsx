"use client";

import {
  AssistantUsageReportPanel,
  Can,
  PlatformQueries,
  ProjectionGapsPanel,
  ProjectionPolicyForm,
  ProjectionSwitchPanel,
  useApiClient,
  useAppQuery,
  useCapabilities,
  useMessages,
} from "~/import.js";

export function PlatformAnalyticsScreen() {
  const { t } = useMessages("platform");
  const capabilities = useCapabilities();
  const client = useApiClient();

  // The audit table's hot window, read from the retention rows rather than restated —
  // and asked for only by a reader who may have it.
  const mayReadRetention = capabilities.can("platform.retention.read");
  const retention = useAppQuery({
    ...PlatformQueries.retention(client),
    enabled: mayReadRetention,
  });
  const auditMonths =
    retention.data?.postgres.find((table) => table.tableName === "activity_log")?.hotMonths ?? null;

  return (
    <main>
      <h1>{t("platform.projection.title")}</h1>
      <Can permission="platform.analytics.read" capabilities={capabilities}>
        <ProjectionSwitchPanel auditMonths={auditMonths} />
        <AssistantUsageReportPanel />
      </Can>
      <Can permission="platform.analytics.manage" capabilities={capabilities}>
        <ProjectionGapsPanel />
        <ProjectionPolicyForm />
      </Can>
    </main>
  );
}
