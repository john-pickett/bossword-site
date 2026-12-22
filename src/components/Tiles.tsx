import type { Color } from '@/game/score';

export const TILE_CLASS: Record<Color, string> = {
  green: 'bg-tile-green text-white',
  orange: 'bg-tile-orange text-gold-ink',
  yellow: 'bg-tile-yellow text-gold-ink',
  gray: 'bg-tile-gray text-white',
};

/** A row of the game's letter tiles. Gold unless each tile has a color. */
export function Tiles({ word, colors, className = '' }: { word: string; colors?: readonly Color[]; className?: string }) {
  return (
    <span role="img" aria-label={word} className={`inline-flex gap-1.5 ${className}`}>
      {word.split('').map((letter, i) => (
        <span
          key={i}
          aria-hidden
          className={`grid h-11 w-10 place-items-center rounded-[10px] border-b-4 border-black/20 text-xl font-black ${
            letter === '?' ? 'bg-hidden text-ink' : colors ? TILE_CLASS[colors[i]] : 'bg-gold text-gold-ink'
          }`}
        >
          {letter}
        </span>
      ))}
    </span>
  );
}
