import { trackPageview } from '@/lib/analytics';

// Chrome can load a page in the background before anyone has opened it
if ('prerendering' in document && document.prerendering) {
  document.addEventListener('prerenderingchange', () => trackPageview(), { once: true });
} else {
  trackPageview();
}

export function onRouterTransitionStart(url: string) {
  trackPageview(url);
}
