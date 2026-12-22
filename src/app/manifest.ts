import type { MetadataRoute } from 'next';

import { DESCRIPTION, PLAY_PACKAGE, SITE_NAME, STORES } from '@/lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: DESCRIPTION,
    start_url: '/',
    display: 'standalone',
    background_color: '#240a1f',
    theme_color: '#240a1f',
    icons: [{ src: '/icon-512.png', sizes: '512x512', type: 'image/png' }],
    related_applications: [
      { platform: 'itunes', url: STORES.apple.url },
      { platform: 'play', url: STORES.google.url, id: PLAY_PACKAGE },
    ],
  };
}
