// The game's own art, from src/components/battle/Grumblegulp.tsx in the game repo.
export type Mood = 'idle' | 'hit' | 'bite' | 'out';

const HAPPY = { mouth: 'M66 136q54 20 108 0-6 44-54 44t-54-44z', teeth: 'M80 140l8 17 10-13zM142 144l10 13 8-17z' };

const FACES: Record<Mood, { mouth: string; teeth: string | null }> = {
  idle: HAPPY,
  out: HAPPY,
  hit: { mouth: 'M100 152q20-22 40 0 2 24-20 24t-20-24z', teeth: null },
  bite: {
    mouth: 'M60 130q60-18 120 0 6 60-60 60t-60-60z',
    teeth: 'M74 127l9 20 10-23zM147 124l10 23 9-20zM100 188l8-16 9 18zM125 190l8-18 8 16z',
  },
};

export function Grumblegulp({ mood = 'idle', className, width, height }: { mood?: Mood; className?: string; width?: number; height?: number }) {
  const { mouth, teeth } = FACES[mood];
  return (
    <svg viewBox="0 0 240 212" className={className} width={width} height={height} aria-hidden>
      <path d="M64 62Q28 48 26 8q28 24 62 24zM176 62q36-14 38-54-28 24-62 24z" fill="#ffe9b8" />
      <path d="M64 62Q40 50 34 24q22 20 46 20zM176 62q24-12 30-38-22 20-46 20z" fill="#d9b06a" />
      <path d="M36 150Q2 146 8 178q8 16 38 8zM204 150q34-4 28 28-8 16-38 8z" fill="#d9443a" />
      <path d="M120 24c62 0 92 48 92 108 0 50-34 70-92 70s-92-20-92-70C28 72 58 24 120 24z" fill="#ff6b57" />
      <path d="M190 66c16 18 22 42 22 66 0 50-34 70-92 70-42 0-71-10-84-34 70 30 168 2 154-102z" fill="#d9443a" />
      <path d="M58 72q16-30 48-36" fill="none" stroke="#ffb19f" strokeWidth={9} strokeLinecap="round" />
      <circle cx={60} cy={112} r={7} fill="#d9443a" />
      <circle cx={50} cy={128} r={5} fill="#d9443a" />
      <circle cx={178} cy={60} r={6} fill="#ff8f78" />
      {mood === 'idle' || mood === 'bite' ? (
        <g>
          <circle cx={120} cy={84} r={35} fill="#fff" />
          <circle cx={120} cy={91} r={19} fill="#1d6d70" />
          <circle cx={120} cy={92} r={10} fill="#14131c" />
          <circle cx={127} cy={84} r={5} fill="#fff" />
          <path d="M82 68q38-34 76 0-4-34-38-34T82 68z" fill="#b5332f" />
        </g>
      ) : (
        <path
          d={mood === 'hit' ? 'M98 64l40 20-40 20' : 'M100 64l40 40M140 64l-40 40'}
          fill="none"
          stroke="#5c1420"
          strokeWidth={11}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      <path d={mouth} fill="#5c1420" />
      {teeth && <path d={teeth} fill="#fff" />}
      <path d="M74 196q-22 0-24 14h48q0-14-24-14zM166 196q-22 0-24 14h48q0-14-24-14z" fill="#b5332f" />
    </svg>
  );
}
