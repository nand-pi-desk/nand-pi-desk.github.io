export const SITE_TITLE = 'NAND PI Notes';
export const SITE_SUBTITLE = 'Process Integration, Device Physics & 3D Memory Architecture';
export const SITE_DESCRIPTION =
  'Independent engineering notes analyzing public semiconductor conference proceedings (IEEE IEDM, VLSI, IMW, IRPS) and open patents from a process integration & device architecture perspective.';
export const SITE_URL = 'https://nand-pi-desk.github.io';

export const TOPICS = [
  'Channel & Cell',
  'Ferroelectrics',
  'Metallization & Etch',
  'Bonding & Periphery',
  'Architecture',
] as const;

export type Topic = (typeof TOPICS)[number];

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
