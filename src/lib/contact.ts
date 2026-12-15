export type ContactMode = "on" | "true" | undefined;

export function contactHref(pathname: string, contact: ContactMode) {
  return contact ? `${pathname}?contact=${contact}` : pathname;
}
