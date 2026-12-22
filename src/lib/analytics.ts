type Props = Record<string, string | number | boolean | null>;

let lastPath: string | null = null;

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
    send('pageview', { path, ...(first ? arrival() : {}) });
  } catch {
    // analytics must never break the page
  }
}
