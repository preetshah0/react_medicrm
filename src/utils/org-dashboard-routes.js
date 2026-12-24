import { ROUTE_PREFIXES } from "../config/routes";

export const ORG_DASHBOARD_BASE = ROUTE_PREFIXES.ORG;

export const ORG_DASHBOARD_TAB_IDS = [
  "dashboard",
  "patients",
  "medical-records",
  "appointments",
  "clinical-notes",
  "prescriptions",
  "laboratory",
  "staff",
  "billing",
  "pharmacy",
  "reports",
  "notifications",
  "settings",
];

export function isOrgDashboardTabId(value) {
  return value != null && ORG_DASHBOARD_TAB_IDS.includes(value);
}

export function orgDashboardSectionPath(section, search) {
  const base = `${ORG_DASHBOARD_BASE}/${section}`;
  if (!search) return base;
  const qs =
    typeof search === "string"
      ? search.startsWith("?")
        ? search.slice(1)
        : search
      : search.toString();
  return qs ? `${base}?${qs}` : base;
}

export function parseOrgDashboardSection(pathname) {
  const prefix = `${ORG_DASHBOARD_BASE}/`;
  if (!pathname.startsWith(prefix)) return null;
  const segment = pathname.slice(prefix.length).split("/")[0];
  if (!segment) return null;
  return isOrgDashboardTabId(segment) ? segment : null;
}

