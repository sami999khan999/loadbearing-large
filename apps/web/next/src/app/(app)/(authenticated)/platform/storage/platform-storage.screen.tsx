"use client";

import {
  Can,
  DeleteTenantPanel,
  TenantExportPanel,
  TenantStorageList,
  useCapabilities,
  useMessages,
} from "~/import.js";

export function PlatformStorageScreen() {
  const { t } = useMessages("platform");
  const capabilities = useCapabilities();

  return (
    <main>
      <h1>{t("platform.storage.title")}</h1>
      <TenantStorageList />
      {
        // Here and not on the shard map, which links to it: one confirmation form that
        // asks for the slug to be typed back, in one place that can get it wrong.
        <Can permission="platform.tenant.manage" capabilities={capabilities}>
          <TenantExportPanel />
          <DeleteTenantPanel />
        </Can>
      }
    </main>
  );
}
