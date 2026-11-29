"use client";

import {
  ArchivedNotificationList,
  Can,
  NotificationList,
  useCapabilities,
  useMessages,
} from "~/import.js";

export function NotificationsScreen({ limit }: { limit: number }) {
  const { t } = useMessages("notification");
  const capabilities = useCapabilities();

  return (
    <main>
      <h1>{t("notification.inbox.title")}</h1>
      <NotificationList limit={limit} />
      {
        // Its own key, because its cost is its own: an archived page pulls a whole
        // tenant-month out of S3, and an organization may grant one and not the other.
        <Can permission="notification.archive.read" capabilities={capabilities}>
          <ArchivedNotificationList />
        </Can>
      }
    </main>
  );
}
