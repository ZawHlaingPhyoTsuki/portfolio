import type { SkillName } from '@/data/lib/skill-icons';
import type { IconSvgElement } from '@hugeicons/react';

export interface NavLink {
  href: string;
  label: string;
}

export interface Experience {
  title: string;
  company: string;
  companyUrl?: string;
  location?: string;
  period: string;
  description: string[];
  technologies: string[];
  image?: string;
}

export interface Education {
  period: string;
  degree: string;
  school: string;
  campus?: string;
}

export type HighlightCategory = 'work' | 'builds' | 'community';

export interface HighlightPhoto {
  src: string;
  alt: string;
  ratio?: number;
}

export interface Highlight {
  category: HighlightCategory;
  period: string;
  title: string;
  description: string;
  image: string;
  href?: string;
  hrefLabel?: string;
  slug?: string;
  details?: string[];
  contributions?: string[];
  photos?: HighlightPhoto[];
}

export interface Project {
  title: string;
  slug: string;
  role: string;
  description: string;
  longDescription?: string;
  image: string;
  technologies: SkillName[];
  liveUrl?: string;
  githubUrl: string;
  featured?: boolean;
  highlights?: string[];
  screenshots?: { src: string; alt: string }[];
}

export interface TechItem {
  name: string;
  icon?: IconSvgElement;
}

export interface Certification {
  date: string;
  name: string;
  issuer: string;
  credentialId?: string;
  url?: string;
}

export interface Hobby {
  content: string;
  tags: string[];
}

export interface ContactMethod {
  icon: IconSvgElement;
  title: string;
  description: string;
  value: string;
  href?: string;
}
