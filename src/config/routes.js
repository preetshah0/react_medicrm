export const ROUTE_PREFIXES = {
  ADMIN: "/admin",
  ORG: "/organization",
};

export const adminPath = (subPath = "") => `${ROUTE_PREFIXES.ADMIN}${subPath}`;
export const orgPath = (subPath = "") => `${ROUTE_PREFIXES.ORG}${subPath}`;

