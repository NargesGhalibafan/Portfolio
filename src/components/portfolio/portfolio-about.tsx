import Image from "next/image";
import {ArrowRight} from "lucide-react";
import {getTranslations} from "next-intl/server";
import {experiences} from "@/data/experience";
import {profile} from "@/data/profile";
import {skillGroups} from "@/data/skills";
import {testimonials} from "@/data/testimonials";
import type {Locale} from "@/i18n/routing";
import type {ContactMode} from "@/lib/contact";
import {formatSkills} from "@/lib/labels";
import {t} from "@/lib/localize";

export async function PortfolioAbout({locale, contact}: {locale: Locale; contact: ContactMode}) {
  const copy = await getTranslations({locale});

  return (
    <section className="portfolio-about" id="resume" data-world-chapter aria-labelledby="about-title">
      <div className="site-wrap">
        <div className="about-heading">
          <div>
            <h2 className="display-title" id="about-title">{copy("portfolio.aboutHeading")}</h2>
            <p>{copy("portfolio.aboutSummary", {
              contact: contact ? "on" : "off",
              location: contact ? t(profile.location, locale) : ""
            })}</p>
          </div>
          <Image
            src={profile.image} alt={t(profile.name, locale)} width={1199} height={1312}
            sizes="(max-width: 720px) 55vw, 24vw" className="about-portrait"
          />
        </div>
        <div className="about-content">
          <div className="about-grid">
            <div>
              <h3 className="eyebrow">{copy("portfolio.experience")}</h3>
              {experiences.map((experience) => (
                <details className="about-experience" key={experience.company}>
                  <summary>
                    <span><strong>{experience.company}</strong>{t(experience.role, locale)}</span>
                    <span>{t(experience.period, locale)} <ArrowRight size={15} aria-hidden="true" className="arrow-inline" /></span>
                  </summary>
                  <p>{t(experience.location, locale)}</p>
                  <ul>
                    {experience.highlights.map((highlight) => <li key={highlight.en}>{t(highlight, locale)}</li>)}
                  </ul>
                </details>
              ))}
            </div>
            <div id="skills">
              <h3 className="eyebrow">{copy("portfolio.skills")}</h3>
              <div className="practice-list">
                {skillGroups.map((group) => (
                  <div key={group.title.en}>
                    <h4>{t(group.title, locale)}</h4>
                    <p>{formatSkills(group.skills, locale)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="about-quotes">
            <h3 className="eyebrow">{copy("common.testimonials")}</h3>
            <div>
              {testimonials.map((item) => (
                <blockquote key={item.name.en}>
                  <p>“{t(item.quote, locale)}”</p>
                  <footer>{t(item.name, locale)} <span>· {t(item.role, locale)}</span></footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
