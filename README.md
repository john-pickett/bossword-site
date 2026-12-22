# Boss Word website

Marketing site for Boss Word (Next.js 16 + Tailwind 4), at https://bosswordgame.com. Every page is static; `/api/e` passes analytics events on to fiveam-api.

```sh
npm run dev     # http://localhost:3000
npm run build
```

## Environment

Copy `.env.example` to `.env.local`, or set these in Vercel. The site builds without any of them.

| Variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Domain for canonicals, the sitemap and OG tags (default `https://bosswordgame.com`) |
| `FIVEAM_EVENTS_KEY` | Analytics. Boss Word's `events_key` from the `apps` table in fiveam-api's database. Off when empty |
| `VISITOR_HASH_SECRET` | Any long random string (`openssl rand -hex 32`), used to count daily visitors without cookies |

Set the last two for Vercel's Production environment only, so previews and local runs send nothing.

## Notes

- Store links live in `src/lib/site.ts`. Colors come from the game's `src/theme.ts`; see `src/app/globals.css`.
- Grumblegulp is the game's own drawing, copied into `src/components/Grumblegulp.tsx`.
- The demo (`src/components/demo/BattleDemo.tsx`) is an Easy battle with the app's rules, minus coins and hints.
- Screenshots in `public/screens` are the game's web build (production mode, 1.2.3) at 390×844 @3x.
- When a page's content changes, update its date in `src/app/sitemap.ts`.
- If the app starts collecting something new, update `src/app/privacy/page.tsx`.
- Analytics events: `pageview`, `store_click` (`store`, `location`), `demo_started`, `demo_finished` (`won`, `clues`, `guesses`).
