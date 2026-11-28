"use client";

import { useMessages, WorkerProcessList, WorkerQueueList } from "~/import.js";

export function PlatformWorkersScreen() {
  const { t } = useMessages("platform");

  return (
    <main>
      <h1>{t("platform.workers.title")}</h1>
      <p>{t("platform.workers.description")}</p>
      <WorkerQueueList />
      <WorkerProcessList />
    </main>
  );
}
