import type { Metadata } from 'next';
import Link from 'next/link';

import { breadcrumbs, JsonLd } from '@/components/JsonLd';
import { ProsePage } from '@/components/Prose';
import { pageMeta, SITE_NAME, SUPPORT_EMAIL } from '@/lib/site';

export const metadata: Metadata = pageMeta(
  `Support | ${SITE_NAME}`,
  `Get help with ${SITE_NAME}: back up your game, move to a new phone, restore a purchase, delete your account or contact us.`,
  '/support',
);

const HELP = [
  { q: 'Can I move my game to a new phone?', a: 'Yes. Open Settings, sign in with Apple or Google, and your game is backed up. Sign in the same way on the new phone to pick it up. If both phones have a saved game, the one with more battles played is kept.' },
  { q: 'I bought coins and they didn’t arrive.', a: 'Open the Store tab and tap Restore purchases. If they’re still missing, email us with the date of the purchase and we’ll sort it out.' },
  { q: 'How do I get a refund?', a: 'Apple and Google handle payments and refunds. Ask at reportaproblem.apple.com for the App Store, or through your order history on Google Play.' },
  { q: 'Why wasn’t my word accepted?', a: 'A clue guess can only use the letters shown. If a real word is missing from a mini-game, tell us and we’ll look at adding it.' },
];

export default function Support() {
  return (
    <ProsePage title="Support" crumb="Support" intro="Stuck, or found a bug? Email us and a person will read it.">
      <JsonLd data={breadcrumbs('Support', '/support')} />
      <p>
        Write to <a href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`${SITE_NAME} support`)}`}>{SUPPORT_EMAIL}</a>.
        Tell us your phone model and what happened.
      </p>
      {HELP.map((h) => (
        <section key={h.q}>
          <h2>{h.q}</h2>
          <p>{h.a}</p>
        </section>
      ))}
      <section>
        <h2 id="delete-account">How do I delete my account?</h2>
        <p>
          In the app, open Settings and tap Delete account twice. That removes your account and cloud save right away. The
          game on your phone stays. If you no longer have the app, email us and we’ll delete it for you. The{' '}
          <Link href="/privacy#delete">privacy policy</Link> says exactly what is removed.
        </p>
      </section>
      <p className="pt-4">
        New to the game? Read <Link href="/how-to-play">how to play</Link>.
      </p>
    </ProsePage>
  );
}
