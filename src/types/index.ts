export const PAGE_IDS = ['about', 'skills', 'projects', 'achievements', 'contact', 'social'] as const;
export type PageId = (typeof PAGE_IDS)[number];

export type Route = { name: 'home' } | { name: PageId } | { name: 'explore'; projectId: string };
export type OfficeView = 'overview' | PageId;
export type Vec3 = [number, number, number];

export type IconKey =
  | 'Code2' | 'Braces' | 'Coffee' | 'Terminal' | 'FileCode2' | 'Atom' | 'Globe' | 'Layout' | 'Box'
  | 'Boxes' | 'Sparkles' | 'Server' | 'Database' | 'Figma' | 'Palette' | 'PenTool' | 'Image'
  | 'GitBranch' | 'Github' | 'Package' | 'Brain' | 'Layers' | 'Film' | 'Hexagon' | 'Shield'
  | 'Brush' | 'Wrench' | 'Compass';

export interface Skill {
  id: string;
  name: string;
  icon: IconKey;
  description: string;
  aliases?: string[];
}
export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  icon: IconKey;
  skills: Skill[];
}

export type ProjectStatus = 'Completed' | 'In Development' | 'Prototype';
export type ProjectVisualKind = 'office' | 'rental' | 'chat';
export interface Project {
  id: string;
  title: string;
  status: ProjectStatus;
  visual: ProjectVisualKind;
  accent: string;
  summary: string;
  description: string[];
  purpose: string;
  features: string[];
  technologies: string[];
  event?: string;
  notes?: string[];
  github?: string;
  live?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  type: string;
  start: string;
  end: string;
  details: string[];
}
export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  kind?: string;
}
export interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
  school: { name: string; results: { label: string; value: string }[] };
}
export interface Profile {
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  phoneHref: string;
  github: string;
  linkedin: string;
  instagram: string;
  instagramHandle: string;
  portfolio: string;
  quote: string;
  services: string[];
  summary: string[];
  objective: string;
  languages: string[];
  education: Education;
}
