export const SITE_TITLE = 'NAND PI Desk';
export const SITE_SUBTITLE = 'Process Integration, Device Physics & 3D Memory Architecture';
export const SITE_DESCRIPTION =
  '3D NAND process integration notes: conferences, open patents & weekly news.';
export const SITE_HERO_DESC =
  'Independent engineering notes analyzing public semiconductor conference proceedings (IEEE IEDM, VLSI, IMW, IRPS, ISSCC, IITC, ESSERC, SISC), open patents, and global NAND industry shifts from a process integration & device architecture perspective.';
export const SITE_URL = 'https://nand-pi-desk.github.io';

export const CATEGORIES = [
  {
    id: 'Patents',
    horizon: 'Future & IP',
    subtitle: 'Architectural IP & structural patent disclosures (EPO / USPTO / KIPO / JPO / CNIPA)',
  },
  {
    id: 'Conferences',
    horizon: 'Future & R&D',
    subtitle: 'Silicon-proven R&D & unit-process breakthroughs (IEDM, VLSI, IMW, IRPS, ISSCC, IITC, ESSERC, SISC)',
  },
  {
    id: 'Industry',
    horizon: 'Present Pulse',
    subtitle: 'Weekly 5-camp production shifts, CapEx/Fab ramps & market dynamics',
  },
] as const;

export type MainCategory = (typeof CATEGORIES)[number]['id'];
export type PostCategory = MainCategory | 'Editorial';

export const CATEGORY_IDS = ['Patents', 'Conferences', 'Industry', 'Editorial'] as const;

/**
 * Google Search Console verification code.
 * Leave empty ('') to omit the meta tag. Paste your verification token string
 * to automatically render <meta name="google-site-verification" content="..." /> in <head>.
 */
export const GOOGLE_SITE_VERIFICATION = 'obm-MRudf-Cr9XJMaQAm-hULyYvXaqOD3T-pTTilsmE';

/**
 * Naver Search Advisor verification code.
 * Leave empty ('') to omit the meta tag. Paste your verification token string
 * to automatically render <meta name="naver-site-verification" content="..." /> in <head>.
 */
export const NAVER_SITE_VERIFICATION = '7da1c3284fa91cb0195dd4de291da3c1adec7484';

/**
 * Google Analytics 4 (GA4) Measurement ID (e.g., 'G-XXXXXXXXXX').
 * Leave empty ('') to disable analytics tracking.
 */
export const GA_MEASUREMENT_ID = 'G-ZSM2FMN2EH';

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
