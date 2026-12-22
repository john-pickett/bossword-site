import type { Metadata, Viewport } from 'next';
import { Lilita_One, Nunito } from 'next/font/google';

import { Footer, Header } from '@/components/Chrome';
import { StickyCta } from '@/components/StickyCta';
import { APP_STORE_ID, DESCRIPTION, PLAY_PACKAGE, PUBLISHER, PUBLISHER_URL, SITE_NAME, SITE_URL, STORES, TAGLINE } from '@/lib/site';

import './globals.css';

const lilita = Lilita_One({ variable: '--font-lilita', subsets: ['latin'], weight: '400' });
const nunito = Nunito({ variable: '--font-nunito', subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME}: Free Word Scramble Game for iPhone & Android`,
    template: `%s | ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: PUBLISHER, url: PUBLISHER_URL }],
  creator: PUBLISHER,
  publisher: PUBLISHER,
  keywords: [
    'Boss Word',
    'word scramble game',
    'unscramble words game',
    'anagram game',
    'word puzzle game',
    'word guessing game',
    'boss battle word game',
    'free word game',
    'offline word game',
    'iPhone word game',
    'Android word game',
  ],
  alternates: { canonical: '/' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: `${SITE_NAME}: ${TAGLINE}`,
    description: DESCRIPTION,
    url: '/',
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image', title: `${SITE_NAME}: ${TAGLINE}`, description: DESCRIPTION },
  itunes: { appId: APP_STORE_ID },
  appLinks: {
    ios: { url: STORES.apple.url, app_store_id: APP_STORE_ID },
    android: { package: PLAY_PACKAGE, url: STORES.google.url },
  },
  category: 'games',
};

export const viewport: Viewport = { themeColor: '#240a1f', colorScheme: 'dark' };

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${lilita.variable} ${nunito.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-white focus:p-3 focus:text-black">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <StickyCta />
      </body>
    </html>
  );
}
