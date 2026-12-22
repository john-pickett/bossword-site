'use client';

import { useEffect, useRef, useState } from 'react';

import { Grumblegulp, type Mood } from '@/components/Grumblegulp';
import { Moon } from '@/components/Scene';

const LINES = ['Oof! My armor!', 'Ow! Who taught you to spell?', 'Stop that!', 'Hey, I felt that one!'];
const WORD = 'KINGDOM';

// Poke him and he reacts like he does in a battle: a hit, a line and one more letter given up.
export function HeroBoss() {
  const [hits, setHits] = useState(0);
  const [mood, setMood] = useState<Mood>('idle');
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const beaten = hits >= WORD.length;
  const poke = () => {
    window.clearTimeout(timer.current);
    if (beaten) {
      setHits(0);
      setMood('idle');
      return;
    }
    const next = hits + 1;
    setHits(next);
    if (next >= WORD.length) {
      setMood('out');
      return;
    }
    setMood('hit');
    timer.current = window.setTimeout(() => setMood('idle'), 700);
  };

  return (
    <div className="relative mx-auto w-full max-w-md select-none">
      <Moon className="absolute top-6 left-1/2 w-[82%] -translate-x-1/2" />
      <p
        className="absolute top-0 left-0 z-10 rounded-2xl rounded-bl-sm bg-white px-4 py-2 font-extrabold text-ink shadow-card"
        aria-live="polite"
      >
        {beaten ? 'Impossible...' : hits === 0 ? 'You again? I was napping.' : LINES[(hits - 1) % LINES.length]}
      </p>
      <button
        type="button"
        onClick={poke}
        aria-label={beaten ? 'Wake Grumblegulp up' : 'Poke Grumblegulp'}
        className="relative block w-full cursor-pointer rounded-[3rem] px-6 pt-20"
      >
        <span className="absolute inset-x-[12%] bottom-0 h-8 rounded-[50%] bg-[#12474c]" aria-hidden />
        <span key={mood === 'idle' ? 'idle' : hits} className={`relative block ${mood === 'hit' ? 'animate-hit' : ''} ${beaten ? 'rotate-[172deg] scale-[0.86] transition-transform duration-500' : ''}`}>
          <Grumblegulp mood={mood} className={`h-auto w-full origin-bottom ${mood === 'idle' ? 'animate-breathe' : ''}`} />
        </span>
      </button>
      <div className="relative mt-5 flex justify-center gap-1.5" aria-hidden>
        {WORD.split('').map((letter, i) => (
          <span
            key={`${i}-${i < hits}`}
            className={`grid h-12 flex-1 place-items-center rounded-[10px] border-b-4 border-black/20 text-2xl font-black ${
              i < hits ? 'animate-pop bg-gold text-gold-ink' : 'bg-hidden text-ink'
            }`}
          >
            {i < hits ? letter : '?'}
          </span>
        ))}
      </div>
    </div>
  );
}
