"use client";

import { ActivityTrendPanel, useMessages } from "~/import.js";

export function AnalyticsScreen() {
  const { t } = useMessages("analytics");

  return (
    <main>
      <h1>{t("analytics.title")}</h1>
      <p>{t("analytics.subtitle")}</p>
      <ActivityTrendPanel />
    </main>
  );
}
