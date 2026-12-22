'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import { Grumblegulp, type Mood } from '@/components/Grumblegulp';
import { MarshHills, Moon } from '@/components/Scene';
import { StoreButtons } from '@/components/StoreButtons';
import { TILE_CLASS } from '@/components/Tiles';
import { BOSS_GUESSES, CLUE_GUESSES, health, newBattle, PUZZLES, solvedCount, usedLetters, type Battle } from '@/game/demo';
import { scoreGuess, type Color } from '@/game/score';
import { track } from '@/lib/analytics';

const HIT_LINES = ['Oof! My armor!', 'Ow! Who taught you to spell?', 'Stop that!', 'Hey, I felt that one!'];
const KEYS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
const RANK: Record<Color, number> = { gray: 0, yellow: 1, orange: 2, green: 3 };

type Sheet = number | 'boss' | null;

export function BattleDemo() {
  const [battle, setBattle] = useState<Battle | null>(null);
  const [sheet, setSheet] = useState<Sheet>(null);
  const [typed, setTyped] = useState('');
  const [mood, setMood] = useState<Mood>('idle');
  const [speech, setSpeech] = useState('You again? I was napping.');
  const [damage, setDamage] = useState<{ id: number; label: string } | null>(null);
  const [misses, setMisses] = useState(0);
  const [note, setNote] = useState('');
  const [over, setOver] = useState<'won' | 'lost' | null>(null);
  const plays = useRef(0);
  const timer = useRef<number | undefined>(undefined);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const start = () => {
    window.clearTimeout(timer.current);
    if (plays.current === 0) plays.current = Math.floor(Math.random() * PUZZLES.length);
    setBattle(newBattle(plays.current++));
    setSheet(null);
    setTyped('');
    setMood('idle');
    setSpeech('You again? I was napping.');
    setDamage(null);
    setNote('');
    setOver(null);
    track('demo_started');
    box.current?.focus({ preventScroll: true });
  };

  const react = (next: Mood, line: string) => {
    window.clearTimeout(timer.current);
    setMood(next);
    setSpeech(line);
    if (next === 'hit' || next === 'bite') timer.current = window.setTimeout(() => setMood('idle'), 700);
  };

  const close = () => {
    setSheet(null);
    setTyped('');
    setNote('');
    box.current?.focus({ preventScroll: true });
  };

  const open = (next: Sheet) => {
    setSheet(next);
    setTyped('');
    setNote('');
    if (next === 'boss') setSpeech('Go on then. Take your best shot.');
    box.current?.focus({ preventScroll: true });
  };

  const submit = () => {
    if (!battle || sheet === null) return;
    const isBoss = sheet === 'boss';
    const answer = isBoss ? battle.boss : battle.clues[sheet].answer;
    if (typed.length < answer.length) return;

    // Once every letter is known, a guess has to use just those letters, as in the app.
    const pool = !isBoss ? answer : solvedCount(battle) === battle.boss.length ? battle.boss : null;
    if (pool && !usedLetters(pool, typed)) {
      setNote('Use only the letters shown.');
      setMisses((n) => n + 1);
      return;
    }
    setNote('');
    setTyped('');

    if (isBoss) {
      const next = { ...battle, bossGuesses: [...battle.bossGuesses, typed] };
      setBattle(next);
      const won = typed === battle.boss;
      if (won || next.bossGuesses.length >= BOSS_GUESSES) {
        setSheet(null);
        setOver(won ? 'won' : 'lost');
        react(won ? 'out' : 'bite', won ? 'Impossible...' : 'Burp. Delicious.');
        setDamage(won ? { id: Date.now(), label: 'K.O.!' } : null);
        track('demo_finished', { won, clues: solvedCount(next), guesses: next.bossGuesses.length });
        return;
      }
      setMisses((n) => n + 1);
      react('bite', 'Wrong word! CHOMP!');
      return;
    }

    const clue = battle.clues[sheet];
    const guesses = [...clue.guesses, typed];
    const status = typed === answer ? 'solved' : guesses.length >= CLUE_GUESSES ? 'failed' : 'open';
    const next = { ...battle, clues: battle.clues.map((c, i) => (i === sheet ? { ...c, guesses, status } : c)) as Battle['clues'] };
    setBattle(next);
    if (status === 'solved') {
      setSheet(null);
      react('hit', HIT_LINES[solvedCount(battle) % HIT_LINES.length]);
      setDamage({ id: Date.now(), label: `-${health(battle) - health(next)}` });
    } else if (status === 'failed') {
      setSheet(null);
      setSpeech('Ha! That letter stays mine.');
    } else {
      setMisses((n) => n + 1);
      setSpeech('Nope! Try that again.');
    }
  };

  const press = (key: string) => {
    if (!battle || sheet === null) return;
    const length = sheet === 'boss' ? battle.boss.length : battle.clues[sheet].answer.length;
    if (key === 'Enter') submit();
    else if (key === 'Backspace') setTyped((t) => t.slice(0, -1));
    else if (/^[a-z]$/.test(key)) setTyped((t) => (t.length < length ? t + key : t));
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (sheet === null || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'Escape') return close();
    // Enter on a focused on-screen button should press that button
    if (e.key === 'Enter' && (e.target as HTMLElement).tagName === 'BUTTON') return;
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (key === 'Enter' || key === 'Backspace' || /^[a-z]$/.test(key)) {
      e.preventDefault();
      press(key);
    }
  };

  const solved = battle ? solvedCount(battle) : 0;
  const hp = !battle ? 100 : over === 'won' ? 0 : health(battle);
  const revealed = battle ? battle.scrambledBoss.slice(0, solved) : '';
  const usedBoss = sheet === 'boss' ? markUsed(revealed, typed) : [];
  const tiles = over && battle ? battle.boss : revealed.padEnd(6, '?');

  return (
    <div
      ref={box}
      tabIndex={-1}
      onKeyDown={onKeyDown}
      role="group"
      aria-label="Playable Boss Word battle"
      className="mx-auto flex h-[720px] w-full max-w-[420px] flex-col overflow-hidden rounded-[2.4rem] border-[8px] border-black bg-ground outline-none"
    >
      {/* Arena */}
      <div className="relative h-[300px] shrink-0 overflow-hidden bg-linear-to-b from-sky to-sky-low">
        <Moon className="absolute top-12 left-1/2 w-56 -translate-x-1/2" />
        <MarshHills className="absolute inset-x-0 bottom-0 h-28 w-full" />
        <div className="relative px-3 pt-3">
          <div
            role="progressbar"
            aria-label="Boss health"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={hp}
            className="relative h-6 overflow-hidden rounded-full bg-ground-dark"
          >
            <span className="absolute inset-y-0 left-0 bg-boss transition-[width] duration-500" style={{ width: `${hp}%` }} />
            <span className="relative block text-center text-sm leading-6 font-black text-white [text-shadow:0_1px_3px_#2b0a10]">{hp} of 100 health</span>
          </div>
        </div>
        <p className="absolute top-11 left-3 z-10 max-w-[75%] rounded-[14px] rounded-bl-[3px] bg-white px-3 py-1.5 text-sm font-extrabold text-ink" aria-live="polite">
          {speech}
        </p>
        <div className="absolute inset-x-0 bottom-14 mx-auto w-44">
          <div
            key={mood === 'idle' ? 'idle' : (damage?.id ?? 0) + misses}
            className={`${mood === 'hit' ? 'animate-hit' : mood === 'bite' ? 'animate-bite' : ''} ${mood === 'out' ? 'rotate-[172deg] scale-[0.86]' : ''}`}
          >
            <Grumblegulp mood={mood} className={`h-auto w-full origin-bottom ${mood === 'idle' ? 'animate-breathe' : ''}`} />
          </div>
        </div>
        {damage && (
          <span
            key={damage.id}
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-28 animate-damage text-center opacity-0 font-display text-6xl text-white [text-shadow:0_3px_6px_#3b1608]"
          >
            {damage.label}
          </span>
        )}
        <div
          className="absolute inset-x-3 bottom-2 flex gap-1.5"
          role="img"
          aria-label={over ? `The Boss Word was ${tiles}` : solved ? `Boss Word letters, scrambled: ${revealed.toUpperCase().split('').join(' ')}` : 'Six hidden Boss Word letters'}
        >
          {tiles.split('').map((letter, i) => (
            <span
              key={`${i}-${letter === '?'}`}
              className={`grid h-11 flex-1 place-items-center rounded-[10px] border-b-4 border-black/20 text-xl font-black uppercase ${
                letter === '?' ? 'bg-hidden text-ink' : 'animate-pop bg-gold text-gold-ink'
              } ${usedBoss[i] ? 'opacity-45' : ''}`}
            >
              {letter}
            </span>
          ))}
        </div>
      </div>

      {/* Lower half */}
      {!battle ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
          <p className="title text-3xl">Six clues. One secret word.</p>
          <p className="font-semibold text-key">This is a real Easy battle. Type on your keyboard or tap the letters.</p>
          <button type="button" onClick={start} className="btn btn-boss w-full py-3 text-2xl">
            Fight Grumblegulp
          </button>
        </div>
      ) : over ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 bg-gold px-5 text-center text-gold-ink">
          <p className="title text-3xl">{over === 'won' ? 'Grumblegulp is down!' : 'Gulped!'}</p>
          <p className="font-bold">
            {over === 'won'
              ? `You named ${battle.boss.toUpperCase()} with ${solved} of ${battle.clues.length} clues solved. Six harder levels are waiting in the app.`
              : `The Boss Word was ${battle.boss.toUpperCase()}. Rematch?`}
          </p>
          <StoreButtons location="demo" className="justify-center" />
          <button type="button" onClick={start} className="btn btn-boss w-full py-2.5 text-xl">
            {over === 'won' ? 'Fight again' : 'Try again'}
          </button>
        </div>
      ) : sheet === null ? (
        <div className="flex flex-1 flex-col gap-2.5 px-3 pt-3 pb-4">
          <div className="flex items-center justify-between font-extrabold">
            <span>
              {solved} of {battle.clues.length} clues solved
            </span>
            <Hearts left={BOSS_GUESSES - battle.bossGuesses.length} />
          </div>
          <div className="grid flex-1 grid-cols-2 gap-2.5">
            {battle.clues.map((c, i) => {
              const left = CLUE_GUESSES - c.guesses.length;
              return (
                <button
                  key={c.answer}
                  type="button"
                  disabled={c.status !== 'open'}
                  onClick={() => open(i)}
                  className={`flex cursor-pointer flex-col items-center justify-center rounded-[15px] border-b-4 border-black/25 disabled:cursor-default ${
                    c.status === 'open' ? 'bg-white text-ink hover:bg-key' : c.status === 'solved' ? 'bg-sky-low text-ground-dark' : 'bg-[#2a4b50] text-[#c3d4d5]'
                  }`}
                >
                  <span className="text-2xl leading-7 font-black tracking-[0.18em] uppercase">{c.status === 'open' ? c.scrambled : c.answer}</span>
                  <span className="text-[13px] font-extrabold">
                    {c.status === 'open' ? `${left} ${left === 1 ? 'guess' : 'guesses'} left` : c.status === 'solved' ? 'Solved' : 'Missed'}
                  </span>
                </button>
              );
            })}
          </div>
          <button type="button" onClick={() => open('boss')} className="btn btn-boss py-2.5 text-xl">
            Strike with the Boss Word
          </button>
        </div>
      ) : (
        <GuessSheet
          key={String(sheet)}
          answer={sheet === 'boss' ? battle.boss : battle.clues[sheet].answer}
          scrambled={sheet === 'boss' ? null : battle.clues[sheet].scrambled}
          guesses={sheet === 'boss' ? battle.bossGuesses : battle.clues[sheet].guesses}
          rows={sheet === 'boss' ? BOSS_GUESSES : CLUE_GUESSES}
          typed={typed}
          misses={misses}
          note={note}
          onKey={press}
          onClose={close}
        />
      )}
    </div>
  );
}

/** Like usedLetters, but skips typed letters the pool doesn't have. */
function markUsed(pool: string, typed: string): boolean[] {
  const used = pool.split('').map(() => false);
  for (const letter of typed) {
    const i = pool.split('').findIndex((l, n) => l === letter && !used[n]);
    if (i !== -1) used[i] = true;
  }
  return used;
}

function Hearts({ left }: { left: number }) {
  return (
    <span role="img" aria-label={`${left} of ${BOSS_GUESSES} Boss guesses left`} className="flex gap-1">
      {Array.from({ length: BOSS_GUESSES }, (_, i) => (
        <svg key={i} viewBox="0 0 24 22" className={`h-5 w-5 ${i < left ? 'fill-boss' : 'fill-ground-dark'}`} aria-hidden>
          <path d="M12 22C5 16 0 12 0 6.5A6.5 6.5 0 0 1 12 3a6.5 6.5 0 0 1 12 3.5C24 12 19 16 12 22z" />
        </svg>
      ))}
    </span>
  );
}

function GuessSheet({
  answer,
  scrambled,
  guesses,
  rows,
  typed,
  misses,
  note,
  onKey,
  onClose,
}: {
  answer: string;
  scrambled: string | null;
  guesses: string[];
  rows: number;
  typed: string;
  misses: number;
  note: string;
  onKey: (key: string) => void;
  onClose: () => void;
}) {
  const [firstMisses] = useState(misses);
  const scored = guesses.map((g) => ({ g, colors: scoreGuess(g, answer) }));
  const keys: Record<string, Color> = {};
  for (const { g, colors } of scored) {
    g.split('').forEach((l, i) => {
      if (!keys[l] || RANK[colors[i]] > RANK[keys[l]]) keys[l] = colors[i];
    });
  }
  const used = scrambled ? markUsed(scrambled, typed) : [];
  const shake = useCallback((el: HTMLDivElement | null) => {
    if (!el || misses === firstMisses) return;
    el.classList.remove('animate-shake');
    void el.offsetWidth;
    el.classList.add('animate-shake');
  }, [misses, firstMisses]);

  return (
    <div className="flex flex-1 flex-col rounded-t-[22px] bg-white px-2 pt-2.5 pb-2 text-ink">
      <div className="flex items-center gap-1.5 pl-2">
        {scrambled ? (
          <span role="img" aria-label={`Scrambled letters: ${scrambled.toUpperCase().split('').join(' ')}`} className="flex flex-1 gap-1.5">
            {scrambled.split('').map((l, i) => (
              <span key={i} className={`grid h-10 w-10 place-items-center rounded-[9px] bg-gold text-xl font-black text-gold-ink uppercase ${used[i] ? 'opacity-35' : ''}`}>
                {l}
              </span>
            ))}
          </span>
        ) : (
          <span className="title flex-1 text-xl">Name the Boss Word</span>
        )}
        <button type="button" onClick={onClose} aria-label="Back to clues" className="grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-key text-2xl font-black">
          ×
        </button>
      </div>
      <p className="mt-1.5 h-5 text-center text-xs font-extrabold" role="status">
        {note || <Legend />}
      </p>
      <div ref={shake} className="flex flex-1 flex-col items-center justify-center gap-1">
        {Array.from({ length: rows }, (_, r) => {
          const past = scored[r];
          const letters = past ? past.g : r === scored.length ? typed : '';
          return (
            <div key={r} className="flex gap-1.5" role="img" aria-label={past ? past.g.split('').map((l, i) => `${l} ${past.colors[i]}`).join(', ') : letters || 'Empty guess'}>
              {answer.split('').map((_, i) => (
                <span
                  key={i}
                  className={`grid h-9 w-9 place-items-center rounded-lg text-lg font-black uppercase ${
                    past ? TILE_CLASS[past.colors[i]] : letters[i] ? 'border-2 border-teal' : 'border-2 border-[#c9dcda]'
                  }`}
                >
                  {letters[i]}
                </span>
              ))}
            </div>
          );
        })}
      </div>
      <div className="flex flex-col gap-1.5 pt-2">
        {KEYS.map((row, r) => (
          <div key={row} className="flex justify-center gap-1">
            {r === 2 && (
              <button type="button" onClick={() => onKey('Enter')} className="h-11 flex-[1.6] cursor-pointer rounded-lg bg-teal text-sm font-black text-white">
                Enter
              </button>
            )}
            {row.split('').map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => onKey(k)}
                className={`h-11 flex-1 cursor-pointer rounded-lg font-black uppercase ${keys[k] ? TILE_CLASS[keys[k]] : 'bg-key text-ink'}`}
              >
                {k}
              </button>
            ))}
            {r === 2 && (
              <button type="button" onClick={() => onKey('Backspace')} aria-label="Delete" className="h-11 flex-[1.6] cursor-pointer rounded-lg bg-key text-sm font-black">
                Del
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function Legend() {
  return (
    <span className="inline-flex gap-2.5">
      {([['green', 'Right spot'], ['orange', 'One away'], ['yellow', 'Wrong spot'], ['gray', 'Not in word']] as const).map(([c, label]) => (
        <span key={c} className="inline-flex items-center gap-1">
          <span className={`h-2.5 w-2.5 rounded-[3px] ${TILE_CLASS[c]}`} />
          {label}
        </span>
      ))}
    </span>
  );
}
