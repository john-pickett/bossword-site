export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://bosswordgame.com').replace(/\/$/, '');

export const SITE_NAME = 'Boss Word';
export const TAGLINE = 'Spell your way past the boss.';
export const DESCRIPTION =
  'Boss Word is a free word scramble game for iPhone and Android. Unscramble clues, steal letters from Grumblegulp and guess the Boss Word to knock him out.';

export const PUBLISHER = 'Five AM Software';
export const PUBLISHER_URL = 'https://fiveamsoftware.com';
export const SUPPORT_EMAIL = 'hello@fiveamsoftware.com';

export const APP_STORE_ID = '6749466731';
export const PLAY_PACKAGE = 'com.fiveamsoftware.bossword';

export const STORES = {
  apple: { label: 'App Store', url: `https://apps.apple.com/us/app/boss-word-scramble-word-game/id${APP_STORE_ID}` },
  google: { label: 'Google Play', url: `https://play.google.com/store/apps/details?id=${PLAY_PACKAGE}` },
} as const;

export type Store = keyof typeof STORES;

export const NAV = [
  { href: '/#play', label: 'Play' },
  { href: '/how-to-play', label: 'How to play' },
  { href: '/#faq', label: 'FAQ' },
] as const;

// A page's own openGraph replaces the root one wholesale, so each page gets the shared image and site name back.
export function pageMeta(title: string, description: string, path: string) {
  const images = [{ url: '/opengraph-image', width: 1200, height: 630, alt: `${SITE_NAME}: ${TAGLINE}` }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website' as const, siteName: SITE_NAME, title, description, url: path, locale: 'en_US', images },
    twitter: { card: 'summary_large_image' as const, title, description, images },
  };
}
