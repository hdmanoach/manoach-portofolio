"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/language";
import { resolveButtons } from "@/lib/projects";
import { BASE_PATH } from "@/lib/site-config";
import type { Lang, Project } from "@/lib/types";

function buildAccessMailto(project: Project, lang: Lang): string {
  const subject =
    lang === "fr"
      ? `Demande d'accès au dépôt ${project.name}`
      : `Access request for the ${project.name} repository`;
  const body =
    lang === "fr"
      ? `Bonjour Manoach,\n\nJe souhaite consulter le dépôt privé « ${project.name} » :\n${project.url}\n\nMerci.`
      : `Hi Manoach,\n\nI would like to view the private repository "${project.name}":\n${project.url}\n\nThank you.`;
  return `mailto:hdmanoach@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function imageSrc(src: string): string {
  if (/^https?:\/\//i.test(src)) return src;
  return `${BASE_PATH}${src.startsWith("/") ? src : `/${src}`}`;
}

export function ProjectCard({ project, index, total }: { project: Project; index: number; total: number }) {
  const { lang, t } = useLanguage();
  const buttons = resolveButtons(project);
  const inProgress = project.status === "in-progress";
  const image = project.image?.src && project.image.alt ? project.image : null;
  const showGithub = buttons.github;
  const showDemo = buttons.demo && Boolean(project.demo);
  const showAccess = buttons.access;

  return (
    <article className="project-card">
      <div className="card-top">
        <span className={`stamp-status ${project.private ? "private" : "public"}`}>
          {project.private ? t.statusPrivate : t.statusPublic}
        </span>
        {inProgress && <span className="stamp-status in-progress">{t.statusInProgress}</span>}
        <span className="repo-index">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
      </div>

      {image && (
        <div className="card-image">
          <Image
            src={imageSrc(image.src)}
            alt={image.alt}
            fill
            sizes="(max-width: 900px) 100vw, 540px"
            loading="lazy"
          />
        </div>
      )}

      <h3 className="repo-name">{project.name}</h3>
      <p className="card-summary">{project.summary[lang]}</p>

      <div className="tags">
        {project.tags.map((tag) => (
          <span className="tag" key={tag}>
            {tag}
          </span>
        ))}
      </div>

      {(showDemo || showGithub || showAccess) && (
        <div className="card-actions">
          {showDemo && (
            <a
              className="link-demo"
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.viewDemo}
            </a>
          )}
          {showGithub && (
            <a
              className="link-github"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.viewGithub}
            </a>
          )}
          {showAccess && (
            <a className="btn-access" href={buildAccessMailto(project, lang)}>
              {t.requestAccess}
            </a>
          )}
        </div>
      )}
    </article>
  );
}
