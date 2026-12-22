import type { Metadata } from 'next';
import Link from 'next/link';

import { breadcrumbs, JsonLd } from '@/components/JsonLd';
import { Phone } from '@/components/Phone';
import { Breadcrumb } from '@/components/Prose';
import { StoreButtons } from '@/components/StoreButtons';
import { Tiles } from '@/components/Tiles';
import { scoreGuess } from '@/game/score';
import { LEVELS, TILES } from '@/lib/content';
import { pageMeta, SITE_NAME, SITE_URL } from '@/lib/site';

const DESCRIPTION =
  'Learn how to play Boss Word: unscramble clues, read the tile colors and guess the Boss Word. Rules for all seven levels, plus coins, scoring and tips.';

export const metadata: Metadata = pageMeta('How to Play Boss Word: Rules, Levels & Tips', DESCRIPTION, '/how-to-play');

const STEPS = [
  { name: 'Pick a clue', text: 'Every battle starts with five to eight scrambled clue words, each five letters long. Tap any of them. The order is up to you.' },
  { name: 'Unscramble it', text: 'Rearrange the letters and press Enter. If you’re wrong, the tiles change color to show how close each letter is. You get one to three guesses per clue, depending on the level.' },
  { name: 'Hit the boss', text: 'A solved clue damages Grumblegulp and reveals one letter of the Boss Word. A clue you miss reveals nothing.' },
  { name: 'Strike with the Boss Word', text: 'Revealed letters show up scrambled. Work out the hidden word and guess it at any time. A wrong guess costs a heart. The right word is a knockout.' },
];

const TIPS = [
  { title: 'Move orange tiles one spot', body: 'Orange means the letter belongs right next door. That usually leaves just one or two places to try.' },
  { title: 'Look for common pairs', body: 'CH, SH, TH, CK and QU tend to stick together. Find the pair first and the rest of the scramble gets smaller.' },
  { title: 'Take the easy clues first', body: 'Every solved clue gives you a Boss letter, so grab the quick ones before you burn guesses on a hard one.' },
  { title: 'Use Boss guesses as clues', body: 'Boss guesses are scored with the same colored tiles. On Easy you have four hearts, so an early guess can teach you a lot.' },
  { title: 'Save coins for a streak', body: 'Prices go up with each level. One more guess at the Boss Word is worth the most when a long streak is on the line.' },
  { title: 'Aim for the checkpoints', body: 'Once you beat Hard, a loss sends you back to Hard, not Easy. The same goes for Master.' },
];

const GUESS = 'TIANG';
const ANSWER = 'GIANT';

export default function HowToPlay() {
  return (
    <div className="pb-20">
      <JsonLd data={breadcrumbs('How to play', '/how-to-play')} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: `How to play ${SITE_NAME}`,
          description: DESCRIPTION,
          image: `${SITE_URL}/screens/battle.png`,
          step: STEPS.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text, url: `${SITE_URL}/how-to-play#battle` })),
        }}
      />

      <div className="mx-auto max-w-6xl px-4 pt-10 sm:pt-14">
        <Breadcrumb crumb="How to play" />
        <h1 className="title title-gold mt-6 text-5xl sm:text-6xl">How to play Boss Word</h1>
        <p className="mt-5 max-w-2xl text-xl font-bold text-mist">
          Unscramble small words to uncover a big one. Guess the big one before Grumblegulp eats all your hearts.
        </p>
      </div>

      <section id="battle" className="mt-14 scroll-mt-14 bg-ground py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-[1fr_280px]">
          <div>
            <h2 className="title text-4xl">A battle, step by step</h2>
            <ol className="mt-8 space-y-6">
              {STEPS.map((s, i) => (
                <li key={s.name} className="flex gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] border-b-4 border-black/20 bg-gold text-xl font-black text-gold-ink">{i + 1}</span>
                  <div>
                    <h3 className="title text-2xl">{s.name}</h3>
                    <p className="mt-1 text-lg font-semibold text-key">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="mx-auto w-60 md:w-full">
            <Phone src="/screens/battle.png" alt="A Boss Word battle on Medium: three of seven clues solved and three Boss letters revealed" sizes="280px" />
          </div>
        </div>
      </section>

      <section id="tiles" className="mx-auto grid max-w-6xl scroll-mt-14 items-center gap-12 px-4 py-16 md:grid-cols-2">
        <div>
          <h2 className="title text-4xl">What the tile colors mean</h2>
          <dl className="mt-8 grid gap-3">
            {TILES.map((t) => (
              <div key={t.name} className="flex items-center gap-4">
                <span aria-hidden><Tiles word={t.name[0]} colors={[t.color]} /></span>
                <dt className="w-20 text-lg font-black">{t.name}</dt>
                <dd className="text-lg font-semibold text-mist">{t.meaning}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="rounded-[2rem] bg-dusk p-8 text-center">
          <Tiles word={GUESS} colors={scoreGuess(GUESS, ANSWER)} />
          <div className="mt-3">
            <Tiles word={ANSWER} colors={scoreGuess(ANSWER, ANSWER)} />
          </div>
          <figcaption className="mx-auto mt-6 max-w-sm font-semibold text-mist">
            The first guess puts I, A and N in the right spots. T and G are yellow, so they’re in the word but not close.
            Swap them and you have GIANT.
          </figcaption>
        </figure>
      </section>

      <section id="levels" className="scroll-mt-14 bg-dusk py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="title text-4xl">All seven levels</h2>
          <p className="mt-4 max-w-2xl text-lg font-semibold text-mist">
            Two wins in a row move you up. From Master on there are fewer clues than Boss letters, so you’ll never see the
            whole word before you have to guess.
          </p>
          <div className="mt-8 overflow-x-auto rounded-2xl bg-night" tabIndex={0} role="region" aria-label="Level rules">
            <table className="w-full min-w-[720px] text-left font-bold">
              <thead className="text-sm text-mist">
                <tr>
                  {['Level', 'Region', 'Boss Word', 'Clues', 'Guesses per clue', 'Boss guesses', 'Tile colors'].map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 font-extrabold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {LEVELS.map((l) => (
                  <tr key={l.name} className="border-t border-plum/60">
                    <th scope="row" className="px-4 py-3 whitespace-nowrap">
                      <span className="mr-2.5 inline-block h-3.5 w-3.5 rounded-full align-[-1px]" style={{ background: l.color }} aria-hidden />
                      <span className="font-display text-lg font-normal">{l.name}</span>
                    </th>
                    <td className="px-4 py-3 whitespace-nowrap">{l.region}</td>
                    <td className="px-4 py-3">{l.letters} letters</td>
                    <td className="px-4 py-3">{l.clues}</td>
                    <td className="px-4 py-3">{l.clueGuesses}</td>
                    <td className="px-4 py-3">{l.bossGuesses}</td>
                    <td className="px-4 py-3">{l.colors}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="coins" className="mx-auto grid max-w-6xl scroll-mt-14 gap-12 px-4 py-16 md:grid-cols-2">
        <div>
          <h2 className="title text-4xl">Coins</h2>
          <div className="mt-5 space-y-3 text-lg font-semibold text-mist">
            <p>You start with 250. Each solved clue pays 1 coin, and beating the boss pays 10 times the level number, so 10 on Easy and 70 on Nightmare. WordSwipe and Unspell pay too.</p>
            <p>Spend coins to reveal a Boss letter, put one in its correct spot, or buy one more guess when you run out. Prices rise with the level.</p>
          </div>
        </div>
        <div>
          <h2 className="title text-4xl">Scoring</h2>
          <div className="mt-5 space-y-3 text-lg font-semibold text-mist">
            <p>Every battle starts at 100 points, and mistakes take points away.</p>
            <ul className="ml-5 list-disc space-y-1">
              <li>Wrong clue guess: 3 points</li>
              <li>Clue missed or never solved: 7 points</li>
              <li>Wrong Boss Word guess: 5 points</li>
              <li>Boss Word not solved: 15 points</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="tips" className="scroll-mt-14 bg-ground py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="title text-4xl">Tips for unscrambling faster</h2>
          <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {TIPS.map((t) => (
              <article key={t.title}>
                <h3 className="title text-2xl text-gold">{t.title}</h3>
                <p className="mt-2 font-semibold text-key">{t.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pt-20 text-center">
        <h2 className="title title-gold text-4xl sm:text-5xl">Ready to spell?</h2>
        <p className="mx-auto mt-4 max-w-md text-lg font-bold text-mist">
          Boss Word is free on iPhone and Android. You can also <Link href="/#play" className="link underline">play a battle in your browser</Link>.
        </p>
        <StoreButtons location="how-to-play" className="mt-8 justify-center" />
      </section>
    </div>
  );
}
