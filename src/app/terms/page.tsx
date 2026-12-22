import type { Metadata } from 'next';
import Link from 'next/link';

import { breadcrumbs, JsonLd } from '@/components/JsonLd';
import { ProsePage } from '@/components/Prose';
import { pageMeta, PUBLISHER, SITE_NAME, SUPPORT_EMAIL } from '@/lib/site';

export const metadata: Metadata = pageMeta(
  `Terms of Use | ${SITE_NAME}`,
  `The terms for using the ${SITE_NAME} app and website, including coins, purchases, refunds and accounts.`,
  '/terms',
);

export default function Terms() {
  return (
    <ProsePage title="Terms of Use" crumb="Terms of use" intro="Last updated December 22, 2026">
      <JsonLd data={breadcrumbs('Terms of Use', '/terms')} />
      <p>
        These terms are an agreement between you and {PUBLISHER} (“we”). They cover the {SITE_NAME} app and this website.
        By using either, you agree to them. If you don’t agree, please don’t use them.
      </p>

      <h2>Who can play</h2>
      <p>
        You need to be at least 13 to create an account. If you’re under 18, or under the age of majority where you live,
        a parent or guardian must agree to these terms and approve any purchases.
      </p>

      <h2>Your license</h2>
      <p>
        We give you a personal, non-exclusive, non-transferable license to use {SITE_NAME} for your own entertainment on
        devices you own or control. We own the game, including its name, characters, art, sound and code. Some word data
        comes from others and stays under its own license, which the app’s Settings screen credits.
      </p>
      <p>Please don’t:</p>
      <ul>
        <li>copy, resell or rent the game, or make another product from it</li>
        <li>reverse engineer it, except where the law allows it</li>
        <li>cheat our purchase system, or interfere with our servers or other players’ accounts</li>
        <li>use the game or this website to break the law</li>
      </ul>
      <p>You’re welcome to share screenshots, videos and streams of the game.</p>

      <h2>Coins and purchases</h2>
      <ul>
        <li>{SITE_NAME} is free to play. You can earn coins in the game or buy them.</li>
        <li>Coins are for use in {SITE_NAME} only. They have no cash value and can’t be sold, transferred or exchanged for money.</li>
        <li>Apple or Google takes payment under its own terms. The price is shown before you buy.</li>
        <li>Refunds are handled by Apple or Google under their policies. Nothing here limits refund rights the law gives you.</li>
        <li>We may change what coins cost and what they buy in the game.</li>
      </ul>

      <h2>Accounts and saved games</h2>
      <p>
        Signing in is optional. Without it, your game is saved only on your device, and deleting the app deletes your
        progress. If you sign in, keep your Apple or Google account secure. We do our best to protect cloud saves, but we
        can’t promise that progress will never be lost. You can delete your account at any time in Settings.
      </p>
      <p>
        Our <Link href="/privacy">privacy policy</Link> explains what we collect and why.
      </p>

      <h2>Changes to the game</h2>
      <p>
        We may update, change or stop offering {SITE_NAME} or any part of it. We may suspend an account that breaks these
        terms. You can stop using the game at any time.
      </p>

      <h2>No warranty</h2>
      <p>
        We provide {SITE_NAME} and this website “as is” and “as available”. As far as the law allows, we make no
        warranties, express or implied, including that they will be free of errors, always available or fit for a
        particular purpose.
      </p>

      <h2>Limit of liability</h2>
      <p>
        As far as the law allows, we aren’t liable for indirect, incidental, special or consequential losses, or for lost
        data or profits. Our total liability for any claim is limited to what you paid us for {SITE_NAME} in the 12 months
        before it, or $20 if that is more. Some places don’t allow these limits, so they may not apply to you. Nothing in
        these terms takes away consumer rights that can’t be waived.
      </p>

      <h2>Apple and Google</h2>
      <p>
        These terms are with us, not with Apple or Google. They aren’t responsible for the game, its content or support,
        or for claims about it. If you got the app from the App Store, Apple and its subsidiaries are third-party
        beneficiaries of these terms and may enforce them. You must also follow the store’s own terms. If the app fails to
        meet a warranty the law requires, you can tell Apple, which may refund the purchase price; Apple has no other
        warranty obligation.
      </p>
      <p>
        You confirm that you aren’t in a country under a U.S. government embargo, or on a U.S. government list of
        prohibited or restricted parties.
      </p>

      <h2>Disputes</h2>
      <p>
        If something goes wrong, email us first and we’ll try to fix it. These terms are governed by the laws of the
        United States and the state where {PUBLISHER} is based, except where the law of your home country gives you
        protections that can’t be waived.
      </p>

      <h2>Changes to these terms</h2>
      <p>
        If these terms change, we’ll update this page and the date at the top. If you keep playing after a change, you
        accept the new terms.
      </p>

      <h2>Contact</h2>
      <p>
        Questions? Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>
    </ProsePage>
  );
}
