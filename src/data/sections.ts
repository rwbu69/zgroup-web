export type SectionTheme = 'dark' | 'light';

export interface SectionDefinition {
  id: string;
  hash: string;
  label: string;
  navColumn: 1 | 2;
  theme: SectionTheme;
  videoName?: string;
}

/**
 * Single-source registry for all 7 full-viewport sections.
 * Navbar, App stage container, and SectionController all read from here.
 */
export const SECTIONS: readonly SectionDefinition[] = [
  {
    id: 'home',
    hash: '#home',
    label: 'HOME',
    navColumn: 1,
    theme: 'dark',
    videoName: 'hero',
  },
  {
    id: 'origins',
    hash: '#origins',
    label: 'ORIGINS',
    navColumn: 1,
    theme: 'dark',
  },
  {
    id: 'members',
    hash: '#members',
    label: 'MEMBERS',
    navColumn: 1,
    theme: 'light',
    videoName: 'members',
  },
  {
    id: 'events',
    hash: '#events',
    label: 'EVENT PORTFOLIO',
    navColumn: 2,
    theme: 'light',
    videoName: 'events-contact',
  },
  {
    id: 'works',
    hash: '#works',
    label: 'OUR WORKS',
    navColumn: 2,
    theme: 'dark',
    videoName: 'music-showcase',
  },
  {
    id: 'gallery',
    hash: '#gallery',
    label: 'GALLERY',
    navColumn: 2,
    theme: 'light',
    videoName: 'gallery',
  },
  {
    id: 'contact',
    hash: '#contact',
    label: 'CONTACT',
    navColumn: 2,
    theme: 'dark',
    videoName: 'events-contact',
  },
] as const;
