export type ContactMode = "on" | "true" | undefined;

export function parseContactMode(value: string | string[] | undefined): ContactMode {
  return value === "on" || value === "true" ? value : undefined;
}

export function contactHref(pathname: string, contact: ContactMode) {
  return contact ? `${pathname}?contact=${contact}` : pathname;
}
