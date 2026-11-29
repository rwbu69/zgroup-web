export interface MemberItem {
  name: string;
  role: string;
  image: string;
}

export interface EventItem {
  title: string;
  year: string;
}

export interface ReleaseItem {
  id: string;
  title: string;
  year: string;
  cover: string;
  description: string;
  tracks: { title: string; duration: string }[];
  links: { label: string; href: string }[];
}

export interface GalleryItem {
  id: string;
  image: string;
  caption: string;
  aspect: string;
  offsetClass: string;
}

const PLACEHOLDER_IMG = '/images/placeholder.png';

export const siteContent = {
  // Real Hero copy (as requested)
  hero: {
    logoImage: PLACEHOLDER_IMG,
    headlineLeft: 'Unity',
    headlineCenter: 'in',
    headlineRight: 'Music',
  },

  // Sections 2–7: Lorem Ipsum + placeholder.png (CMS-ready)
  origins: {
    statement:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    narrative:
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate.',
    founders: [
      { image: PLACEHOLDER_IMG, alt: 'Placeholder portrait 1' },
      { image: PLACEHOLDER_IMG, alt: 'Placeholder portrait 2' },
    ],
  },

  members: {
    eyebrow: 'MEMBERS',
    subtitle:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
    list: [
      { name: 'LOREM IPSUM', role: 'DOLOR SIT AMET', image: PLACEHOLDER_IMG },
      { name: 'CONSECTETUR', role: 'ADIPISCING ELIT', image: PLACEHOLDER_IMG },
      { name: 'EIUSMOD TEMPOR', role: 'INCIDIDUNT LABORE', image: PLACEHOLDER_IMG },
    ] satisfies MemberItem[],
  },

  events: {
    label: 'Supported &\nOrganized Events',
    list: [
      { title: 'Lorem Ipsum Festival Dolor', year: '2026' },
      { title: 'Consectetur Adipiscing Expo', year: '2026' },
      { title: 'Sed Do Eiusmod — Surabaya', year: '2026' },
      { title: 'Tempor Incididunt — Jakarta', year: '2026' },
      { title: 'Magna Aliqua Showcase', year: '2025' },
      { title: 'Ut Enim Minim — Jakarta', year: '2025' },
    ] satisfies EventItem[],
  },

  works: {
    title: 'Music\nShowcase',
    releases: [
      {
        id: 'release-01',
        title: 'LOREM IPSUM VOL. I',
        year: '2024',
        cover: PLACEHOLDER_IMG,
        description:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
        tracks: [
          { title: '01. Lorem Ipsum Intro', duration: '02:48' },
          { title: '02. Dolor Sit Amet (Remix)', duration: '03:24' },
          { title: '03. Consectetur Nocturne', duration: '04:12' },
          { title: '04. Adipiscing Elit Edit', duration: '03:36' },
          { title: '05. Magna Aliqua Outro', duration: '02:55' },
        ],
        links: [
          { label: 'Spotify', href: '#works' },
          { label: 'YouTube', href: '#works' },
          { label: 'SoundCloud', href: '#works' },
        ],
      },
      {
        id: 'release-02',
        title: 'DOLOR SIT MIX',
        year: '2025',
        cover: PLACEHOLDER_IMG,
        description:
          'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
        tracks: [
          { title: '01. Eiusmod Tempor', duration: '03:10' },
          { title: '02. Incididunt Ut Labore', duration: '03:45' },
          { title: '03. Quis Nostrud (VIP)', duration: '04:02' },
          { title: '04. Exercitation Ullamco', duration: '03:18' },
          { title: '05. Commodo Consequat', duration: '03:50' },
        ],
        links: [
          { label: 'Spotify', href: '#works' },
          { label: 'YouTube', href: '#works' },
          { label: 'Bandcamp', href: '#works' },
        ],
      },
      {
        id: 'release-03',
        title: 'ADIPISCING SESSIONS',
        year: '2025',
        cover: PLACEHOLDER_IMG,
        description:
          'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
        tracks: [
          { title: '01. Duis Aute Irure', duration: '03:05' },
          { title: '02. Reprehenderit Dub', duration: '04:18' },
          { title: '03. Voluptate Velit', duration: '03:42' },
          { title: '04. Cillum Dolore', duration: '03:29' },
        ],
        links: [
          { label: 'Spotify', href: '#works' },
          { label: 'SoundCloud', href: '#works' },
        ],
      },
      {
        id: 'release-04',
        title: 'MAGNA ALIQUA LP',
        year: '2026',
        cover: PLACEHOLDER_IMG,
        description:
          'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
        tracks: [
          { title: '01. Excepteur Sint', duration: '02:58' },
          { title: '02. Occaecat Cupidatat', duration: '03:54' },
          { title: '03. Sunt In Culpa', duration: '04:08' },
          { title: '04. Mollit Anim', duration: '03:31' },
          { title: '05. Est Laborum Finale', duration: '04:22' },
        ],
        links: [
          { label: 'Spotify', href: '#works' },
          { label: 'YouTube', href: '#works' },
          { label: 'Bandcamp', href: '#works' },
        ],
      },
    ] satisfies ReleaseItem[],
  },

  gallery: {
    eyebrow: 'GALLERY',
    subtitle: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
    items: [
      {
        id: 'g1',
        image: PLACEHOLDER_IMG,
        caption: 'Lorem ipsum dolor',
        aspect: 'aspect-[3/4]',
        offsetClass: 'md:translate-y-4',
      },
      {
        id: 'g2',
        image: PLACEHOLDER_IMG,
        caption: 'Sit amet consectetur',
        aspect: 'aspect-square',
        offsetClass: 'md:-translate-y-8',
      },
      {
        id: 'g3',
        image: PLACEHOLDER_IMG,
        caption: 'Adipiscing elit sed',
        aspect: 'aspect-[4/5]',
        offsetClass: 'md:translate-y-10',
      },
      {
        id: 'g4',
        image: PLACEHOLDER_IMG,
        caption: 'Eiusmod tempor',
        aspect: 'aspect-[16/11]',
        offsetClass: 'md:-translate-y-4',
      },
      {
        id: 'g5',
        image: PLACEHOLDER_IMG,
        caption: 'Incididunt labore',
        aspect: 'aspect-[3/4]',
        offsetClass: 'md:translate-y-6',
      },
    ] satisfies GalleryItem[],
  },

  contact: {
    headline: 'Lorem ipsum dolor sit!',
    email: 'lorem.ipsum@example.com',
    copyright: 'COPYRIGHT 2026 - LOREM IPSUM - ALL RIGHTS RESERVED.',
  },
} as const;
