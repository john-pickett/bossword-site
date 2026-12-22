import type { Metadata } from 'next';
import Link from 'next/link';

import { Grumblegulp } from '@/components/Grumblegulp';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-20 text-center">
      <Grumblegulp mood="bite" className="mx-auto h-auto w-56" />
      <h1 className="title title-gold mt-8 text-5xl">Gulped!</h1>
      <p className="mt-4 text-xl font-bold text-mist">Grumblegulp ate this page, or it never existed.</p>
      <Link href="/" className="btn btn-boss mt-8 py-3 text-xl">
        Back to the start
      </Link>
    </section>
  );
}
