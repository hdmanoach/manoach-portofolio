import raw from "@/data/projects.json";
import { domainOrder as defaultDomainOrder } from "./i18n";
import type {
  DomainId,
  Project,
  ProjectsData,
  ProjectsDisplay,
  SiteSettings
} from "./types";

const data = raw as ProjectsData;

export const projects: Project[] = data.projects;
export const settings: SiteSettings = data.settings ?? {};

export function effectiveDomainOrder(): DomainId[] {
  const configured = (settings.domainOrder ?? []).filter(
    (id, index, list) => defaultDomainOrder.includes(id) && list.indexOf(id) === index
  );
  return [...configured, ...defaultDomainOrder.filter((id) => !configured.includes(id))];
}

export function resolveButtons(
  project: Pick<Project, "private" | "demo" | "buttons">
): { github: boolean; demo: boolean; access: boolean } {
  const buttons = project.buttons ?? {};
  return {
    github: buttons.github ?? !project.private,
    demo: buttons.demo ?? Boolean(project.demo),
    access: buttons.access ?? project.private
  };
}

export function projectsByDomain(domain: DomainId): Project[] {
  const matching = projects.filter(
    (project) => project.domain === domain || project.secondaryDomains?.includes(domain)
  );
  const featured = matching.filter((project) => project.featured);
  const rest = matching.filter((project) => !project.featured);
  return [...featured, ...rest];
}

export const projectsDisplay: ProjectsDisplay =
  settings.projectsDisplay === "grid" ? "grid" : "carousel";
