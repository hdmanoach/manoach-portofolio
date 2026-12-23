"use client";

import { BackToTop } from "@/components/BackToTop";
import { CertCategory } from "@/components/CertCategory";
import { ContactCard } from "@/components/ContactCard";
import { DomainPanel } from "@/components/DomainPanel";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import {
  aboutParagraphs,
  certifications,
  contact,
  education,
  learning,
  skills,
  values
} from "@/lib/content";
import { domains } from "@/lib/i18n";
import { useLanguage } from "@/lib/language";
import {
  effectiveDomainOrder,
  projects,
  projectsByDomain,
  projectsDisplay,
  settings
} from "@/lib/projects";
import type { Lang } from "@/lib/types";
import { useScrollReveal } from "@/lib/use-scroll-reveal";

export interface CvLink {
  file: string;
  href: string;
  label: Record<Lang, string> | null;
}

function cvLabel(file: string, labels: Record<string, string>): string {
  const known = labels[file];
  if (known) return known;
  const base = file
    .replace(/^cv[-_\s]*/i, "")
    .replace(/\.pdf$/i, "")
    .replace(/[-_]+/g, " ")
    .trim();
  const title = base.replace(/\b\p{L}/gu, (c) => c.toUpperCase());
  return `CV — ${title} ↓`;
}

export default function HomePage({ availableCvs }: { availableCvs: CvLink[] }) {
  const { lang, t } = useLanguage();
  useScrollReveal();
  const availability = settings.availability?.[lang]?.trim() ?? "";
  const orderedDomains = effectiveDomainOrder()
    .map((id) => domains.find((domain) => domain.id === id))
    .filter((domain): domain is (typeof domains)[number] => Boolean(domain));

  return (
    <>
      <header className="site-header">
        <div className="container header-row">
          <div className="brand">
            M<span>.</span>H<span>.</span>D
          </div>
          <nav className="site-nav" aria-label="Sections">
            <a href="#apropos">{t.navAbout}</a>
            <a href="#competences">{t.navSkills}</a>
            <a href="#projets">{t.navProjects}</a>
            <a href="#formations">{t.navTraining}</a>
            <a href="#contact">{t.navContact}</a>
          </nav>
          <LanguageSwitcher />
        </div>
      </header>

      <main>
        <section className="masthead">
          <div className="container">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1>{t.heroTitle}</h1>
            {availability && <p className="availability">{availability}</p>}
            <p className="role">
              {lang === "fr"
                ? "Admin Système • DevOps • Infrastructure • Sécurité"
                : "Systems Administration • DevOps • Infrastructure • Security"}
            </p>
            <p className="lead">{t.heroLead}</p>
            <div className="masthead-actions">
              <ContactCard />
              <p className="meta">{t.heroMeta(projects.length)}</p>
            </div>
          </div>
        </section>

        <section id="apropos" className="section">
          <div className="container">
            <div className="section-head" data-reveal>
              <div>
                <p className="label">{t.aboutLabel}</p>
                <h2>{t.aboutTitle}</h2>
              </div>
            </div>

            <div className="about-grid">
              <div className="about-text" data-reveal-stagger>
                {aboutParagraphs.map((paragraph) => (
                  <p key={paragraph.fr} data-reveal>
                    {paragraph[lang]}
                  </p>
                ))}

                {availableCvs.length > 0 && (
                  <div className="cv-row" data-reveal>
                    {availableCvs.map((cv) => (
                      <a key={cv.file} className="btn-cv" href={cv.href} download>
                        {cv.label?.[lang] || cvLabel(cv.file, t.cvLabels)}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="fiche-stack" data-reveal-stagger>
                <article className="fiche" data-reveal>
                  <p className="fiche-tab">{education.tab[lang]}</p>
                  <h3 className="fiche-title">{education.degree[lang]}</h3>
                  <p className="fiche-meta">{education.place[lang]}</p>
                </article>
                <article className="fiche" data-reveal>
                  <p className="fiche-tab">{learning.tab[lang]}</p>
                  <ul className="fiche-list">
                    {learning.lines.map((line) => (
                      <li key={line.fr}>{line[lang]}</li>
                    ))}
                  </ul>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section id="competences" className="section alt">
          <div className="container">
            <div className="section-head" data-reveal>
              <div>
                <p className="label">{t.skillsLabel}</p>
                <h2>{t.skillsTitle}</h2>
              </div>
            </div>

            <div className="skills-grid" data-reveal-stagger>
              {skills.map((group) => (
                <article className="fiche skill-card" key={group.title.fr} data-reveal>
                  <p className="fiche-tab">{group.title[lang]}</p>
                  <ul className="fiche-list">
                    {group.items.map((item) => (
                      <li key={item.fr}>{item[lang]}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projets" className="section">
          <div className="container">
            <div className="section-head" data-reveal>
              <div>
                <p className="label">{t.projectsLabel}</p>
                <h2>{t.projectsTitle}</h2>
              </div>
              <p className="hint">{t.projectsHint}</p>
            </div>

            <div className="domains" data-reveal-stagger>
              {orderedDomains.map((domain, position) => (
                <DomainPanel
                  key={domain.id}
                  domain={{ ...domain, num: position + 1 }}
                  projects={projectsByDomain(domain.id)}
                  display={projectsDisplay}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="formations" className="section alt">
          <div className="container">
            <div className="section-head" data-reveal>
              <div>
                <p className="label">{t.trainingLabel}</p>
                <h2>{t.trainingTitle}</h2>
              </div>
              <p className="hint">{t.trainingHint}</p>
            </div>

            <div className="cert-stack" data-reveal-stagger>
              {certifications.map((category) => (
                <CertCategory key={category.title.fr} category={category} />
              ))}
            </div>
          </div>
        </section>

        <section id="observations" className="section">
          <div className="container narrow">
            <div className="section-head" data-reveal>
              <div>
                <p className="label">{t.valueLabel}</p>
                <h2>{t.valueTitle}</h2>
              </div>
            </div>

            <div className="fiche" data-reveal>
              <ul className="value-list">
                {values.map((value) => (
                  <li key={value.fr}>{value[lang]}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="contact">
        <div className="container inner" data-reveal>
          <p className="note">
            © 2026 Manoach HOSSOU DODO — {t.footerNote}
          </p>
          <nav className="footer-links" aria-label={t.footerContact}>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
              {t.linkedIn}
            </a>
            <a href={contact.github} target="_blank" rel="noopener noreferrer">
              {t.github}
            </a>
            <a href={`mailto:${contact.email}`}>{t.email}</a>
            <a
              href={`https://wa.me/${contact.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.whatsapp}
            </a>
          </nav>
        </div>
      </footer>

      <BackToTop />
    </>
  );
}
