"use client";

import { useMessages, WidgetDefaultForm } from "~/import.js";

export function WidgetSettingsScreen() {
  const { t } = useMessages("widget");

  return (
    <main>
      <h1>{t("widget.defaults.title")}</h1>
      <WidgetDefaultForm zone="dashboard.main" />
    </main>
  );
}
