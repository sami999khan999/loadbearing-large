"use client";

import { ROUTES, ShardMapPanel, useMessages } from "~/import.js";

export function PlatformShardsScreen() {
  const { t } = useMessages("platform");

  return (
    <main>
      <h1>{t("platform.shards.title")}</h1>
      <ShardMapPanel storageHref={ROUTES.platform.storage} />
    </main>
  );
}
