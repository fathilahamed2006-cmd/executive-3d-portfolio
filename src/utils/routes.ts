import { PAGE_IDS, type PageId, type Route } from '../types';
import { projects } from '../data/projects';

export const hrefs = {
  home: '#/',
  page: (id: PageId) => `#/${id}`,
  explore: (projectId: string) => `#/explore/${projectId}`,
};

export const PAGE_TITLES: Record<PageId, string> = {
  about: 'About',
  skills: 'Skills',
  projects: 'Projects',
  achievements: 'Achievements',
  contact: 'Contact',
  social: 'Profiles',
};

const isPageId = (v: string): v is PageId => (PAGE_IDS as readonly string[]).includes(v);

export function parseHash(hash: string): Route {
  const [a, b] = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  if (!a) return { name: 'home' };
  if (a === 'explore') {
    const valid = projects.some((p) => p.id === b);
    return { name: 'explore', projectId: valid ? (b as string) : projects[0].id };
  }
  if (isPageId(a)) return { name: a };
  return { name: 'home' };
}

export const navigate = (href: string): void => {
  window.location.hash = href;
};
