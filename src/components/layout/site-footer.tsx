import type {Locale} from "@/i18n/routing";
import {profile} from "@/data/profile";

export function SiteFooter({locale}: {locale: Locale}) {
  return (
    <footer className="bg-inverse px-6 py-10 text-inverseText">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-inverseText/65 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} {profile.name}. Portfolio.</p>
        <div className="flex gap-4">
          {profile.socials.map((social) => (
            <a key={social.label} href={social.href} className="transition hover:text-inverseText" aria-label={social.label}>
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
