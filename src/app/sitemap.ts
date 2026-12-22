import type { MetadataRoute } from 'next';

import { SITE_URL } from '@/lib/site';

// Update a page's date when its content really changes; search engines ignore dates that always move.
const PAGES = [
  { path: '/', lastModified: '2026-12-22', priority: 1, images: ['battle', 'guess', 'hit', 'win', 'map', 'swipe', 'unspell'] },
  { path: '/how-to-play', lastModified: '2026-12-22', priority: 0.8, images: ['battle'] },
  { path: '/support', lastModified: '2026-12-22', priority: 0.4, images: [] },
  { path: '/privacy', lastModified: '2026-12-22', priority: 0.2, images: [] },
  { path: '/terms', lastModified: '2026-12-22', priority: 0.2, images: [] },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(({ path, lastModified, priority, images }) => ({
    url: path === '/' ? SITE_URL : `${SITE_URL}${path}`,
    lastModified,
    priority,
    images: images.map((name) => `${SITE_URL}/screens/${name}.png`),
  }));
}
