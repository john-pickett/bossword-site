import Image from 'next/image';
import Link from 'next/link';

import { StoreButtons } from '@/components/StoreButtons';
import { NAV, PUBLISHER, PUBLISHER_URL, SITE_NAME } from '@/lib/site';

export function Logo() {
  return (
    <span className="inline-flex items-center gap-3">
      <Image src="/icon-512.png" alt="" width={40} height={40} className="rounded-[22%]" />
      <span className="title title-gold text-2xl">{SITE_NAME}</span>
    </span>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-night/95 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center gap-6 px-4 py-2.5">
        <Link href="/" aria-label={`${SITE_NAME} home`}>
          <Logo />
        </Link>
        <ul className="ml-auto hidden items-center gap-7 font-extrabold text-mist sm:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="hover:text-gold">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/#download" className="btn btn-boss ml-auto py-1.5 text-lg sm:ml-0">
          Get the app
        </Link>
      </nav>
    </header>
  );
}

const FOOTER = [
  { title: 'The game', links: [['/#play', 'Play a battle'], ['/how-to-play', 'How to play'], ['/how-to-play#levels', 'All seven levels'], ['/how-to-play#tips', 'Tips']] },
  { title: 'Help', links: [['/support', 'Support'], ['/#faq', 'FAQ'], ['/privacy', 'Privacy policy'], ['/terms', 'Terms of use']] },
] as const;

export function Footer() {
  return (
    <footer className="mt-auto bg-dusk">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm font-semibold text-mist">A word scramble game with a boss to beat. Free on iPhone and Android.</p>
          <StoreButtons location="footer" className="mt-6" />
        </div>
        {FOOTER.map((group) => (
          <div key={group.title}>
            <h2 className="title text-xl text-gold">{group.title}</h2>
            <ul className="mt-4 space-y-2 font-bold text-mist">
              {group.links.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-gold">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="px-4 pb-24 text-center text-sm font-semibold text-mist/80 md:pb-8">
        © 2026 <a href={PUBLISHER_URL} className="hover:text-gold">{PUBLISHER}</a>
      </p>
    </footer>
  );
}
