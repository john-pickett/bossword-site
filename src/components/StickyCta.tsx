'use client';

import { useEffect, useState } from 'react';

import { usePreferredStore } from '@/components/StoreButtons';
import { tagStoreLink, track } from '@/lib/analytics';
import { STORES } from '@/lib/site';

// On phones, once the hero's buttons scroll away, keep one tap to the visitor's own store in reach.
export function StickyCta() {
  const store = usePreferredStore();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!store) return null;
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-dusk/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur transition-transform md:hidden ${
        show ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <a
        href={STORES[store].url}
        target="_blank"
        rel="noopener"
        onClick={(e) => {
          tagStoreLink(e.currentTarget);
          track('store_click', { store, location: 'sticky' });
        }}
        className="flex items-center justify-center gap-2 btn btn-gold py-3 text-lg"
      >
        Get Boss Word free on {store === 'apple' ? 'the App Store' : 'Google Play'}
      </a>
    </div>
  );
}
