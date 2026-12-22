import type { Metadata } from 'next';

import { breadcrumbs, JsonLd } from '@/components/JsonLd';
import { ProsePage } from '@/components/Prose';
import { pageMeta, PUBLISHER, SITE_NAME, SUPPORT_EMAIL } from '@/lib/site';

export const metadata: Metadata = pageMeta(
  `Privacy Policy | ${SITE_NAME}`,
  `What the ${SITE_NAME} app and website collect, why, how long we keep it, and how to delete it. No ads and no data sales.`,
  '/privacy',
);

export default function Privacy() {
  return (
    <ProsePage title="Privacy Policy" crumb="Privacy policy" intro="Last updated December 22, 2026">
      <JsonLd data={breadcrumbs('Privacy Policy', '/privacy')} />
      <p>
        {SITE_NAME} is made by {PUBLISHER} (“we”). This policy covers the {SITE_NAME} app for iPhone, iPad and Android and
        this website. We collect what we need to run the game and make it better. We never sell your data, and there are
        no ads or advertising trackers.
      </p>

      <h2>What stays on your device</h2>
      <p>
        Your coins, levels, streaks, game history and settings are saved on your device. You can play without an account.
      </p>

      <h2>Optional account and cloud save</h2>
      <p>
        You can sign in with Apple or Google to back up your game. We then receive an account identifier from them and,
        depending on the provider and what you allow, your email address, name and profile picture. We use this only to
        sign you in and keep your game in sync between your devices.
      </p>
      <p>
        While you’re signed in, your saved game is copied to our servers. It includes your coins, levels, streaks, game
        history and a record of coin purchases. Our sign-in system is shared by the {PUBLISHER} apps, so signing in the
        same way in another of our apps uses the same account.
      </p>

      <h2>Purchases</h2>
      <p>
        Apple or Google processes your payment. We never see or store your card details. We use RevenueCat to confirm and
        restore purchases. It receives your purchase history, a random customer ID and basic device information.
      </p>

      <h2>How the app is used</h2>
      <p>
        The app sends us usage events, such as battles started and finished, mini-games played, screens opened, hints and
        purchases made, and whether signing in worked. Each comes with the time, the app version and whether you’re on
        iOS or Android. They carry a random ID made when the app is installed. We don’t connect that ID to your name,
        email or account. We use these events to fix problems and balance the levels.
      </p>

      <h2>This website</h2>
      <p>
        This site has no analytics cookies. We record the pages viewed, the site or campaign link that brought you here,
        your country, demo battles played and store buttons clicked. To count visitors, we turn your IP address and
        browser type into a code that changes every day. We store the code, but not your IP address.
      </p>

      <h2>Who handles data for us</h2>
      <ul>
        <li>Supabase stores accounts, saved games and usage events.</li>
        <li>Heroku runs our servers.</li>
        <li>Vercel hosts this website.</li>
        <li>RevenueCat confirms purchases.</li>
        <li>Apple and Google handle sign-in and payments.</li>
      </ul>
      <p>
        They may process data in the United States and other countries. We may also share information if the law requires
        it.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep your account and cloud save until you delete them. We delete individual usage events after 12 months, and
        keep only daily totals that don’t identify anyone.
      </p>

      <h2 id="delete">Deleting your account and data</h2>
      <p>
        In the app, open Settings and tap Delete account. This deletes your {SITE_NAME} account and cloud save. If you
        don’t use the same sign-in with another {PUBLISHER} app, the sign-in itself is deleted too. The game on your phone
        stays until you delete the app.
      </p>
      <p>
        You can also email <a href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`Delete my ${SITE_NAME} account`)}`}>{SUPPORT_EMAIL}</a>{' '}
        and we’ll delete it for you. Apple, Google and RevenueCat keep their own purchase records.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on where you live, you may have the right to see, correct, export or delete the personal information we
        hold about you, or to object to how we use it. Email us and we’ll help, wherever you are.
      </p>

      <h2>Children</h2>
      <p>
        {SITE_NAME} is not directed at children under 13, and we don’t knowingly collect personal information from them. If
        you believe a child has given us personal information, contact us and we’ll delete it.
      </p>

      <h2>Changes</h2>
      <p>If this policy changes, we’ll update this page and the date at the top.</p>

      <h2>Contact</h2>
      <p>
        Questions? Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>
    </ProsePage>
  );
}
