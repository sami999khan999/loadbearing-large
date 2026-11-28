"use client";

import {
  Can,
  MailDeliveryList,
  MailSettingsForm,
  useCapabilities,
  useMessages,
  useSession,
} from "~/import.js";

export function PlatformMailScreen() {
  const { t } = useMessages("platform");
  const { user } = useSession();
  const capabilities = useCapabilities();

  return (
    <main>
      <h1>{t("platform.mail.title")}</h1>
      <p>{t("platform.mail.description")}</p>
      <Can permission="platform.mail.manage" capabilities={capabilities}>
        <MailSettingsForm defaultOrganizationId={user?.activeOrganizationId ?? ""} />
      </Can>
      <MailDeliveryList defaultOrganizationId={user?.activeOrganizationId ?? ""} />
    </main>
  );
}
