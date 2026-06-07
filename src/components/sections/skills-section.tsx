import {GitBranch, Handshake, LayoutDashboard, PenTool} from "lucide-react";
import {skillGroups} from "@/data/skills";
import type {Locale} from "@/i18n/routing";
import {commonLabels} from "@/lib/labels";
import {t} from "@/lib/localize";
import {Reveal} from "@/components/motion/reveal";
import {SectionHeading} from "@/components/ui/section-heading";

const skillIcons = [GitBranch, LayoutDashboard, PenTool, Handshake];

export function SkillsSection({locale}: {locale: Locale}) {
  const labels = commonLabels(locale);

  return (
    <section id="skills" data-section className="bg-bg px-5 md:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow={labels.skillsEyebrow} title={locale === "en" ? "Design Capability System" : locale === "fa" ? "سیستم توانمندی طراحی" : "نظام قدرات التصميم"} align="center" />
        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, index) => {
            const SkillIcon = skillIcons[index];

            return (
              <Reveal key={group.title.en} delay={index * 0.06}>
                <article className="group h-full rounded-[32px] border border-line bg-surface/72 p-7 shadow-soft backdrop-blur transition hover:-translate-y-1 hover:border-accent/35 md:p-8">
                  <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent transition group-hover:bg-accent group-hover:text-bg">
                    <SkillIcon className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-xl font-semibold leading-tight text-text md:text-2xl">{t(group.title, locale)}</h3>
                  <p className="mt-3 leading-7 text-muted">{t(group.description, locale)}</p>
                  <div className="mt-7 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span key={skill} className="rounded-full border border-line bg-bg/80 px-3 py-2 text-sm font-medium text-muted">{skill}</span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
