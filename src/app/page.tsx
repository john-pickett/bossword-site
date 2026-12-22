import Image from 'next/image';
import Link from 'next/link';

import { BattleDemo } from '@/components/demo/BattleDemo';
import { Grumblegulp } from '@/components/Grumblegulp';
import { HeroBoss } from '@/components/HeroBoss';
import { JsonLd } from '@/components/JsonLd';
import { Phone } from '@/components/Phone';
import { MarshHills, MarshTree } from '@/components/Scene';
import { StoreButtons } from '@/components/StoreButtons';
import { FAQ, LEVELS } from '@/lib/content';
import { DESCRIPTION, PUBLISHER, PUBLISHER_URL, SITE_NAME, SITE_URL, STORES } from '@/lib/site';

const STEPS = [
  {
    title: 'Unscramble the clues',
    body: 'Each clue is a five-letter word with its letters mixed up. Colored tiles show how close every guess came.',
    src: '/screens/guess.png',
    alt: 'Boss Word clue screen: the scrambled letters TNAGI with a guess scored in green and yellow tiles',
  },
  {
    title: 'Steal his letters',
    body: 'A solved clue smacks Grumblegulp and shakes loose one letter of the Boss Word. He hates that.',
    src: '/screens/hit.png',
    alt: 'Boss Word battle: a solved clue hits Grumblegulp for 12 damage and reveals the letter D',
  },
  {
    title: 'Name the Boss Word',
    body: 'Clues alone won’t finish him. Work out the hidden word and strike before your hearts run out.',
    src: '/screens/win.png',
    alt: 'Boss Word victory screen: Grumblegulp upside down, knocked out by the word KINGDOM',
  },
];

const SCREENSHOTS = ['battle', 'guess', 'hit', 'win', 'map', 'swipe', 'unspell', 'home'];

export default function Home() {
  const org = { '@type': 'Organization', '@id': `${SITE_URL}/#publisher`, name: PUBLISHER, url: PUBLISHER_URL };
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': ['MobileApplication', 'VideoGame'],
              '@id': `${SITE_URL}/#app`,
              name: SITE_NAME,
              alternateName: 'Boss Word: Scramble Word Game',
              description: DESCRIPTION,
              url: SITE_URL,
              image: `${SITE_URL}/icon-512.png`,
              screenshot: SCREENSHOTS.map((s) => `${SITE_URL}/screens/${s}.png`),
              applicationCategory: 'GameApplication',
              applicationSubCategory: 'Word',
              genre: ['Word', 'Puzzle'],
              gamePlatform: ['iOS', 'Android'],
              operatingSystem: 'iOS, Android',
              playMode: 'SinglePlayer',
              numberOfPlayers: { '@type': 'QuantitativeValue', value: 1 },
              inLanguage: 'en',
              isAccessibleForFree: true,
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
              installUrl: [STORES.apple.url, STORES.google.url],
              sameAs: [STORES.apple.url, STORES.google.url],
              publisher: org,
            },
            { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL, inLanguage: 'en', publisher: { '@id': org['@id'] } },
            {
              '@type': 'FAQPage',
              '@id': `${SITE_URL}/#faq`,
              mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
            },
          ],
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-linear-to-b from-sky to-sky-low">
        <MarshHills className="absolute inset-x-0 bottom-0 h-56 w-full" />
        <MarshTree className="absolute bottom-24 -left-4 hidden h-80 min-[1500px]:block" />
        <MarshTree className="absolute right-0 bottom-24 hidden h-72 -scale-x-100 xl:block" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pt-10 pb-16 md:grid-cols-[1.1fr_1fr] md:pt-16 md:pb-20">
          <div>
            <h1 className="title title-gold text-5xl sm:text-6xl lg:text-7xl">Spell your way past the boss.</h1>
            <p className="mt-6 max-w-lg text-xl font-bold text-white">
              Boss Word is a word scramble game with a monster in the way. Unscramble clues, steal letters from
              Grumblegulp, then guess his secret word to knock him flat.
            </p>
            <StoreButtons location="hero" className="mt-8" />
            <p className="mt-5 text-xl font-bold text-white">
              Free, with no ads. <Link href="#play" className="underline decoration-gold decoration-2 underline-offset-4 hover:text-gold">Or fight him right here</Link>.
            </p>
          </div>
          <HeroBoss />
        </div>
      </section>

      {/* How a battle works */}
      <section className="bg-ground py-20" aria-labelledby="how-title">
        <div className="mx-auto max-w-6xl px-4">
          <h2 id="how-title" className="title text-center text-4xl sm:text-5xl">How to beat a word monster</h2>
          <ol className="mt-14 grid gap-14 md:grid-cols-3 md:gap-8">
            {STEPS.map((s, i) => (
              <li key={s.src} className="flex flex-col items-center text-center">
                <span className="grid h-12 w-12 place-items-center rounded-[10px] border-b-4 border-black/20 bg-gold text-2xl font-black text-gold-ink">{i + 1}</span>
                <h3 className="title mt-4 text-2xl">{s.title}</h3>
                <p className="mt-2 max-w-xs font-semibold text-key">{s.body}</p>
                <div className="mt-7 w-56">
                  <Phone src={s.src} alt={s.alt} sizes="224px" />
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-12 text-center">
            <Link href="/how-to-play" className="link text-lg">Read the full rules and tips</Link>
          </p>
        </div>
      </section>

      {/* Demo */}
      <section id="play" className="scroll-mt-14 bg-dusk py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-[1fr_440px]">
          <div>
            <h2 className="title title-gold text-4xl sm:text-5xl">Go on, pick a fight</h2>
            <p className="mt-5 max-w-lg text-lg font-semibold text-mist">
              Play a whole battle in your browser, with the same rules as Easy in the app. No download, no sign-up.
            </p>
            <ul className="mt-8 grid max-w-lg gap-4 text-lg font-semibold">
              <li><strong className="font-black text-gold">Solve clues in any order.</strong> You get three guesses at each one.</li>
              <li><strong className="font-black text-gold">Watch for orange tiles.</strong> That letter is right, but one spot off.</li>
              <li><strong className="font-black text-gold">Strike whenever you’re ready.</strong> You get four tries at the Boss Word. Fewer clues, bigger bragging rights.</li>
            </ul>
          </div>
          <div className="-mx-2 sm:mx-0">
            <BattleDemo />
          </div>
        </div>
      </section>

      {/* The climb */}
      <section className="bg-linear-to-b from-dusk via-[#8c2a45] to-[#e5532d] py-20" aria-labelledby="climb-title">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-[300px_1fr] lg:gap-20">
          <div className="order-2 mx-auto w-64 md:order-1 md:w-full">
            <Phone src="/screens/map.png" alt="Boss Word kingdom map: a trail from Easy up through seven regions to Nightmare at the Burning Castle" />
          </div>
          <div className="order-1 md:order-2">
            <h2 id="climb-title" className="title text-4xl sm:text-5xl">Climb from Slime Meadow to the Burning Castle</h2>
            <p className="mt-5 max-w-xl text-lg font-semibold">
              Win two in a row and you move up a level. The words get stranger, the guesses get fewer, and Grumblegulp gets
              smugger. Beat Hard or Master to earn a checkpoint.
            </p>
            <ol className="mt-8 grid gap-2">
              {LEVELS.map((l) => (
                <li key={l.name} className="flex items-center gap-4 rounded-2xl bg-night px-4 py-2.5">
                  <span className="h-5 w-5 shrink-0 rounded-full" style={{ background: l.color }} aria-hidden />
                  <h3 className="title text-lg">{l.region}</h3>
                  <span className="ml-auto text-right text-sm font-extrabold text-mist">
                    {l.name}<span className="hidden sm:inline">, {l.letters} letters</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Mini-games */}
      <section className="py-20" aria-labelledby="mini-title">
        <div className="mx-auto max-w-6xl px-4">
          <h2 id="mini-title" className="title text-4xl sm:text-5xl">Two quick games for coins</h2>
          <p className="mt-4 max-w-2xl text-lg font-semibold text-mist">
            Play each up to three times a day. Spend what you earn on a hint, or one last guess when he has you cornered.
          </p>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {[
              { name: 'WordSwipe', body: 'Drag across touching letters to make words. Used letters drop away and new ones fall in. You have 60 seconds.', src: '/screens/swipe.png', alt: 'WordSwipe mini-game: a four by four grid of letters with 58 seconds left', className: 'bg-water text-water-ink' },
              { name: 'Unspell', body: 'Take one long word apart. Spell as many smaller words as you can from its letters before 90 seconds run out.', src: '/screens/unspell.png', alt: 'Unspell mini-game: eight scrambled letters to build words from', className: 'bg-gold text-gold-ink' },
            ].map((g) => (
              <article key={g.name} className={`grid items-end gap-6 overflow-hidden rounded-[2rem] px-7 pt-8 sm:grid-cols-[1fr_210px] ${g.className}`}>
                <div className="self-center sm:pb-8">
                  <h3 className="title text-3xl">{g.name}</h3>
                  <p className="mt-3 text-lg font-bold">{g.body}</p>
                </div>
                <div className="mx-auto h-72 w-52 overflow-hidden rounded-t-[2rem] border-x-[8px] border-t-[8px] border-black">
                  <Image src={g.src} alt={g.alt} width={1170} height={2532} sizes="208px" className="h-auto w-full" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-14 bg-dusk py-20">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="title text-4xl sm:text-5xl">Questions before the fight</h2>
          <div className="mt-10 grid gap-3">
            {FAQ.map((f) => (
              <details key={f.q} className="group rounded-2xl bg-night p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-black [&::-webkit-details-marker]:hidden">
                  <h3>{f.q}</h3>
                  <span className="text-2xl text-gold transition-transform group-open:rotate-45" aria-hidden>+</span>
                </summary>
                <p className="mt-3 font-semibold text-mist">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Download */}
      <section id="download" className="relative scroll-mt-14 overflow-hidden bg-linear-to-b from-sky to-sky-low">
        <MarshHills className="absolute inset-x-0 bottom-0 h-40 w-full" />
        <div className="relative mx-auto max-w-3xl px-4 pt-20 pb-12 text-center">
          <h2 className="title title-gold text-5xl sm:text-6xl"><span className="block">He’s napping.</span> <span className="block">Now’s your chance.</span></h2>
          <p className="mx-auto mt-5 max-w-md text-xl font-bold">Get Boss Word free on iPhone, iPad and Android.</p>
          <StoreButtons location="download" className="mt-8 justify-center" />
          <Grumblegulp mood="out" className="mx-auto mt-10 h-auto w-60 rotate-[172deg]" />
        </div>
      </section>
    </>
  );
}
