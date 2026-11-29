"use client";

import { AccountPanel, useMessages } from "~/import.js";

export function PlatformAccountsScreen() {
  const { t } = useMessages("platform");

  return (
    <main>
      <h1>{t("platform.accounts.title")}</h1>
      <p>{t("platform.accounts.description")}</p>
      <AccountPanel />
    </main>
  );
}
