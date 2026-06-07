import {Download, Mail, MapPin, Phone} from "lucide-react";
import {experiences} from "@/data/experience";
import {profile} from "@/data/profile";
import type {Locale} from "@/i18n/routing";
import {commonLabels} from "@/lib/labels";
import {t} from "@/lib/localize";
import {Reveal} from "@/components/motion/reveal";
import {Button} from "@/components/ui/button";
import {SectionHeading} from "@/components/ui/section-heading";

export function ResumeSection({locale}: {locale: Locale}) {
  const labels = commonLabels(locale);

  const facts = [
    {icon: MapPin, label: labels.location, value: t(profile.location, locale)},
    {icon: Mail, label: labels.email, value: profile.email},
    {icon: Phone, label: labels.phone, value: profile.phone},
    {icon: Download, label: labels.languages, value: t(profile.languages, locale)}
  ];

  return (
    <section id="resume" data-section className="bg-surface px-5 md:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow={labels.resumeEyebrow} title={labels.currentRole}>
          <p>{t(profile.summary, locale)}</p>
        </SectionHeading>
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <Reveal className="space-y-4">
            <div className="rounded-[30px] border border-line bg-bg p-7 shadow-soft md:p-8">
              <h3 className="font-display text-xl font-semibold text-text md:text-2xl">{t(profile.role, locale)}</h3>
              <p className="mt-4 leading-7 text-muted">{labels.availability}</p>
              <Button href={profile.resumeUrl} variant="secondary" className="mt-7">
                <Download className="me-2 h-4 w-4" />
                {labels.downloadResume}
              </Button>
            </div>
            {facts.map((fact) => (
              <div key={fact.label} className="flex gap-4 rounded-3xl border border-line bg-surface p-5 shadow-soft transition hover:-translate-y-0.5 hover:border-accent/30">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                  <fact.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm text-muted">{fact.label}</p>
                  <p className="break-words font-semibold text-text">{fact.value}</p>
                </div>
              </div>
            ))}
          </Reveal>
          <div className="space-y-5">
            {experiences.map((experience, index) => (
              <Reveal key={experience.company} delay={index * 0.05}>
                <article className="relative overflow-hidden rounded-[32px] border border-line bg-surface p-6 shadow-soft transition hover:-translate-y-1 hover:border-accent/35 md:p-8">
                  <div className="absolute inset-y-8 start-0 w-1 rounded-e-full bg-gradient-to-b from-accent to-sand" />
                  <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-text">{experience.company}</h3>
                      <p className="text-accent">{t(experience.role, locale)} / {t(experience.location, locale)}</p>
                    </div>
                    <p className="rounded-full bg-text px-4 py-2 text-sm text-bg">{t(experience.period, locale)}</p>
                  </div>
                  <ul className="mt-6 grid gap-3 text-sm leading-7 text-muted md:grid-cols-2">
                    {experience.highlights.map((highlight) => (
                      <li key={highlight.en} className="rounded-2xl bg-bg/70 px-4 py-3">{t(highlight, locale)}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
