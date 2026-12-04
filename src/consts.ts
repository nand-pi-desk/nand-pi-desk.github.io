export const SITE_TITLE = 'NAND PI Notes';
export const SITE_SUBTITLE = 'Process Integration, Device Physics & 3D Memory Architecture';
export const SITE_DESCRIPTION =
  'Independent engineering notes analyzing public semiconductor conference proceedings (IEEE IEDM, VLSI, IMW, IRPS), open patents, and industry shifts from a process integration & device architecture perspective.';
export const SITE_URL = 'https://nand-pi-desk.github.io';

export const CATEGORIES = [
  {
    id: 'Patents',
    horizon: 'Far Future (3–7+ yrs)',
    subtitle: 'Early architectural IP & structural patent disclosures',
  },
  {
    id: 'Conferences',
    horizon: 'Near Future (1–3 yrs)',
    subtitle: 'Silicon-proven R&D & unit-process breakthroughs (IEDM, VLSI, IMW, IRPS)',
  },
  {
    id: 'Industry',
    horizon: 'Present Pulse',
    subtitle: 'Commercial production shifts, product ramps & market dynamics',
  },
] as const;

export type MainCategory = (typeof CATEGORIES)[number]['id'];
export type PostCategory = MainCategory | 'Editorial';

export const CATEGORY_IDS = ['Patents', 'Conferences', 'Industry', 'Editorial'] as const;

export const TECH_TAGS = [
  'Channel & Cell',
  'Ferroelectrics',
  'Metallization & Etch',
  'Bonding & Periphery',
  'Architecture',
] as const;

export type TechTag = (typeof TECH_TAGS)[number];

/**
 * Google Search Console verification code.
 * Leave empty ('') to omit the meta tag. Paste your verification token string
 * to automatically render <meta name="google-site-verification" content="..." /> in <head>.
 */
export const GOOGLE_SITE_VERIFICATION = '';

/**
 * Giscus comments configuration (powered by GitHub Discussions).
 * Fill in repoId and categoryId from https://giscus.app to activate comments immediately.
 */
export const GISCUS_CONFIG = {
  repo: 'nand-pi-desk/nand-pi-desk.github.io',
  repoId: '',
  category: 'Announcements',
  categoryId: '',
  mapping: 'pathname',
  strict: '0',
  reactionsEnabled: '1',
  emitMetadata: '0',
  inputPosition: 'top',
  lang: 'en',
} as const;
