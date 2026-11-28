"use client";

import {
  DigestHourForm,
  NotificationPreferenceForm,
  PushDeviceForm,
  useCapabilities,
  useMessages,
} from "~/import.js";

export function NotificationSettingsScreen() {
  const { t } = useMessages("notification");
  const capabilities = useCapabilities();

  return (
    <main>
      <h1>{t("notification.preference.title")}</h1>
      <NotificationPreferenceForm />
      <PushDeviceForm />
      <DigestHourForm canManage={capabilities.can("notification.digest.manage")} />
    </main>
  );
}
