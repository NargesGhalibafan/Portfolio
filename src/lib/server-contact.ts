import "server-only";
import type {ContactMode} from "./contact";

export function getContactDetails() {
  const email = process.env.PORTFOLIO_CONTACT_EMAIL?.trim();
  const phone = process.env.PORTFOLIO_CONTACT_PHONE?.trim();
  return email && phone ? {email, phone} : undefined;
}

export function parseContactMode(value: string | string[] | undefined): ContactMode {
  return (value === "on" || value === "true") && getContactDetails() ? value : undefined;
}
