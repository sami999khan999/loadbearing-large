"use client";

import { DashboardZone, Link, type NavItem, useMessages, useSession } from "~/import.js";

export function DashboardScreen({ nav }: { nav: readonly NavItem[] }) {
  const { t } = useMessages("nav");
  const shell = useMessages("common");
  const { user } = useSession();

  // The session already carries every membership with its role, so naming the current one
  // costs no query.
  const active = user?.organizations.find((entry) => entry.id === user.activeOrganizationId);

  return (
    <>
      <h1>{t("nav.home.title", { organization: active?.name ?? shell.t("state.empty") })}</h1>
      {active ? <p>{t("nav.home.role", { role: active.roleName })}</p> : null}
      <DashboardZone
        nav={nav}
        renderLink={(route, label, icon) => (
          <Link key={route} href={route}>
            {icon}
            {label}
          </Link>
        )}
      />
    </>
  );
}
