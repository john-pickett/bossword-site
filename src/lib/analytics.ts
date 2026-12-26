type Props = Record<string, string | number | boolean | null>;

// From any campaign link made in App Store Connect (the pt= number). Apple ignores campaign tags without it.
const APPLE_PROVIDER_TOKEN = '127918692';

let lastPath: string | null = null;
let source = 'direct';

function send(name: string, event: Record<string, unknown>) {
  const now = new Date().toISOString();
  const body = JSON.stringify({ id: crypto.randomUUID(), name, occurred_at: now, sent_at: now, ...event });
  // keepalive lets the request finish when a store link takes the visitor away
  fetch('/api/e', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true }).catch(() => {});
}

export function track(event: string, props?: Props) {
  try {
    send(event, { path: location.pathname, props });
  } catch {
    // analytics must never break the page
  }
}

// How the visitor arrived: only meaningful for the first page of a visit, not for in-site navigation.
function arrival() {
  const query = new URLSearchParams(location.search);
  const utm = Object.fromEntries(
    ['source', 'medium', 'campaign', 'content', 'term'].flatMap((key) => {
      const value = query.get(`utm_${key}`);
      return value ? [[key, value]] : [];
    }),
  );
  const bare = (host: string) => host.replace(/^www\./, '');
  const external = document.referrer && bare(new URL(document.referrer).hostname) !== bare(location.hostname);
  return { utm, referrer: external ? document.referrer : undefined };
}

export function trackPageview(url: string = location.href) {
  try {
    const path = new URL(url, location.href).pathname;
    if (path === lastPath) return;
    const first = lastPath === null;
    lastPath = path;
    const from = first ? arrival() : undefined;
    if (from) source = (from.utm.source ?? (from.referrer ? new URL(from.referrer).hostname : 'direct')).toLowerCase();
    send('pageview', { path, ...from });
  } catch {
    // analytics must never break the page
  }
}

// Tells the store which channel sent the visitor, so its own reports can count downloads by channel.
export function tagStoreLink(link: HTMLAnchorElement) {
  try {
    const url = new URL(link.href);
    if (url.hostname === 'play.google.com') {
      url.searchParams.set('referrer', new URLSearchParams({ utm_source: source, utm_medium: 'website', utm_campaign: 'site' }).toString());
    } else if (url.hostname === 'apps.apple.com' && APPLE_PROVIDER_TOKEN) {
      url.searchParams.set('pt', APPLE_PROVIDER_TOKEN);
      url.searchParams.set('ct', `site-${source.replace(/[^a-z0-9]+/g, '-')}`.slice(0, 30));
      url.searchParams.set('mt', '8');
    }
    link.href = url.href;
  } catch {
    // the untagged link still works
  }
}
