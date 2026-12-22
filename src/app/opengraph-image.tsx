import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { ImageResponse } from 'next/og';

import { Grumblegulp } from '@/components/Grumblegulp';

export const alt = 'Boss Word: spell your way past the boss. A free word scramble game for iPhone and Android.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const [lilita, nunito] = await Promise.all(
  ['LilitaOne.ttf', 'Nunito-Black.ttf'].map((f) => readFile(join(process.cwd(), 'src/assets', f))),
);

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ display: 'flex', width: '100%', height: '100%', position: 'relative', background: 'linear-gradient(#14585f, #58b8a6)', fontFamily: 'Nunito', color: '#fff' }}>
        <div style={{ position: 'absolute', right: 40, top: 60, width: 480, height: 480, borderRadius: 480, background: '#f7dc8b' }} />
        <svg width={1200} height={260} viewBox="0 0 1200 260" style={{ position: 'absolute', left: 0, bottom: 0 }}>
          <path d="M0 80q150-60 300-12t300-4 300 0 300-8v204H0z" fill="#2f8c86" />
          <path d="M0 140q220-44 440-14t400-8 360 6v136H0z" fill="#1d6d70" />
          <path d="M0 214h1200v46H0z" fill="#0f3f45" />
        </svg>
        <div style={{ position: 'absolute', right: 50, top: 130, display: 'flex' }}>
          <Grumblegulp width={460} height={406} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', padding: '72px 0 0 64px', width: 700 }}>
          <div style={{ fontFamily: 'Lilita', fontSize: 108, lineHeight: 1, whiteSpace: 'nowrap', color: '#ffd94a', textShadow: '0 9px 0 #c98c14' }}>BOSS WORD</div>
          <div style={{ fontSize: 48, lineHeight: 1.15, marginTop: 36, width: 480 }}>Spell your way past the boss.</div>
          <div style={{ display: 'flex', gap: 10, marginTop: 40 }}>
            {['G', 'D', 'K', '?', '?', '?'].map((l, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 72,
                  height: 80,
                  borderRadius: 16,
                  fontSize: 42,
                  background: l === '?' ? '#8aa3a6' : '#ffd94a',
                  color: l === '?' ? '#14383c' : '#3b1608',
                  borderBottom: '7px solid rgba(0,0,0,0.2)',
                }}
              >
                {l}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 28, marginTop: 44, whiteSpace: 'nowrap' }}>Free word scramble game for iPhone and Android</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Lilita', data: lilita, weight: 400, style: 'normal' },
        { name: 'Nunito', data: nunito, weight: 900, style: 'normal' },
      ],
    },
  );
}
