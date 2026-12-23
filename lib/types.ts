export type Lang = "fr" | "en";

export type DomainId = "data-ia" | "sysadmin" | "devops" | "cyber" | "webdev";

export type ProjectStatus = "done" | "in-progress";

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface ProjectButtons {
  github?: boolean;
  demo?: boolean;
  access?: boolean;
}

export interface Project {
  id: string;
  name: string;
  url: string;
  private: boolean;
  domain: DomainId;
  tags: string[];
  summary: Record<Lang, string>;
  demo?: string;
  status?: ProjectStatus;
  image?: ProjectImage;
  secondaryDomains?: DomainId[];
  buttons?: ProjectButtons;
  featured?: boolean;
}

export interface CvEntry {
  file: string;
  label: Record<Lang, string>;
}

export type ProjectsDisplay = "carousel" | "grid";

export interface SiteSettings {
  domainOrder?: DomainId[];
  availability?: Record<Lang, string>;
  cvs?: CvEntry[];
  projectsDisplay?: ProjectsDisplay;
}

export interface ProjectsData {
  projects: Project[];
  settings?: SiteSettings;
}

export interface DomainMeta {
  id: DomainId;
  num: number;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
}
