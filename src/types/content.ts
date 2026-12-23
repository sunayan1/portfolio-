export type Tone = "cream" | "black" | "burgundy";

export type ProjectArtKey =
  | "hate-speech"
  | "quantrag"
  | "ingestion"
  | "esia"
  | "meetingmind"
  | "phishing";

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  year?: string;
  status?: string;
  summary: string;
  problem: string;
  approach: string;
  highlights: string[];
  technologies: string[];
  art: ProjectArtKey;
  repoUrl?: string;
}

export interface ExperienceEntry {
  period: string;
  role: string;
  organization: string;
  details: string[];
}

export interface EducationEntry {
  institution: string;
  degree: string;
  period: string;
  coursework: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface ContactMethod {
  label: string;
  value: string;
  href: string;
  external: boolean;
}

export interface NavItem {
  to: string;
  label: string;
}
