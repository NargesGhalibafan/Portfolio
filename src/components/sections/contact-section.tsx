import {Mail, MapPin, Phone} from "lucide-react";
import {profile} from "@/data/profile";
import type {Locale} from "@/i18n/routing";
import {commonLabels} from "@/lib/labels";
import {t} from "@/lib/localize";
import {Button} from "@/components/ui/button";
import {Reveal} from "@/components/motion/reveal";

export function ContactSection({locale}: {locale: Locale}) {
  const labels = commonLabels(locale);

  return (
    <section id="contact" data-section className="relative overflow-hidden bg-inverse px-5 text-inverseText md:px-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgb(var(--color-accent)/0.24),transparent_38%)]" />
      <div className="noise absolute inset-0 opacity-10" />
      <Reveal className="relative mx-auto max-w-5xl text-center">
        <p className="mb-5 text-sm uppercase tracking-[0.25em] text-accentSoft">{profile.email}</p>
        <h2 className="text-balance font-display text-[clamp(1.7rem,3.6vw,3.2rem)] font-semibold leading-tight">{labels.contactTitle}</h2>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href={`mailto:${profile.email}`} variant="secondary">{labels.contactCta}</Button>
          <Button href={`tel:${profile.phone.replaceAll(" ", "")}`} variant="ghost" className="text-inverseText hover:bg-inverseText/10">{profile.phone}</Button>
        </div>
        <div className="mx-auto mt-12 grid max-w-3xl gap-4 text-start md:grid-cols-3">
          <div className="rounded-3xl border border-inverseText/10 bg-inverseText/[0.06] p-5 text-inverseText/78"><Mail className="mb-3 h-5 w-5 text-accentSoft" aria-hidden />{profile.email}</div>
          <div className="rounded-3xl border border-inverseText/10 bg-inverseText/[0.06] p-5 text-inverseText/78"><Phone className="mb-3 h-5 w-5 text-accentSoft" aria-hidden />{profile.phone}</div>
          <div className="rounded-3xl border border-inverseText/10 bg-inverseText/[0.06] p-5 text-inverseText/78"><MapPin className="mb-3 h-5 w-5 text-accentSoft" aria-hidden />{t(profile.location, locale)}</div>
        </div>
      </Reveal>
    </section>
  );
}
