import { createHmac } from 'node:crypto';
import { after } from 'next/server';

const API_URL = process.env.FIVEAM_API_URL || 'https://fiveam-api-16928d9fb9a1.herokuapp.com';
const MAX_BODY = 8_000;

// Changes every UTC day, so visitors can be counted per day without a cookie or a stored IP address.
function visitorId(secret: string, ip: string, userAgent: string) {
  const day = new Date().toISOString().slice(0, 10);
  return createHmac('sha256', secret).update(`${day}|${ip}|${userAgent}`).digest('hex').slice(0, 32);
}

export async function POST(request: Request) {
  const key = process.env.FIVEAM_EVENTS_KEY;
  const secret = process.env.VISITOR_HASH_SECRET;
  if (!key || !secret) return new Response(null, { status: 204 });

  const site = request.headers.get('sec-fetch-site');
  if (site && site !== 'same-origin') return new Response(null, { status: 403 });

  const text = await request.text();
  if (text.length > MAX_BODY) return new Response(null, { status: 413 });
  let event: Record<string, unknown>;
  try {
    event = JSON.parse(text);
    if (typeof event !== 'object' || event === null) throw new Error('not an object');
  } catch {
    return new Response(null, { status: 400 });
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? '';
  const userAgent = request.headers.get('user-agent') ?? '';
  const { id, name, occurred_at, sent_at, path, referrer, utm, props } = event;
  const batch = {
    platform: 'web',
    visitor_id: visitorId(secret, ip, userAgent),
    sent_at,
    country: request.headers.get('x-vercel-ip-country'),
    events: [{ id, name, occurred_at, path, referrer, utm, props }],
  };

  after(async () => {
    try {
      const response = await fetch(`${API_URL}/v1/events`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', 'User-Agent': userAgent },
        body: JSON.stringify(batch),
        signal: AbortSignal.timeout(5_000),
      });
      if (!response.ok) console.error(`Event not stored: ${response.status}`);
    } catch (error) {
      console.error('Event not stored:', error);
    }
  });
  return new Response(null, { status: 204 });
}
