// Real Easy battles: six-letter Boss Words and "easy" clue words from the game's lists.
export const PUZZLES = [
  { boss: 'dragon', clues: ['crown', 'magic', 'storm', 'giant', 'flash', 'beach'] },
  { boss: 'wizard', clues: ['queen', 'spell', 'ghost', 'brave', 'candy', 'music'] },
  { boss: 'trophy', clues: ['prize', 'medal', 'crowd', 'proud', 'rugby', 'clubs'] },
  { boss: 'puzzle', clues: ['piano', 'clock', 'juice', 'pizza', 'tiger', 'flood'] },
  { boss: 'knight', clues: ['royal', 'grace', 'guard', 'quest', 'block', 'lucky'] },
] as const;

export const CLUE_GUESSES = 3;
export const BOSS_GUESSES = 4;

export type Clue = { answer: string; scrambled: string; guesses: string[]; status: 'open' | 'solved' | 'failed' };
export type Battle = { boss: string; scrambledBoss: string; clues: Clue[]; bossGuesses: string[] };

function scramble(word: string): string {
  const letters = word.split('');
  do {
    for (let i = letters.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [letters[i], letters[j]] = [letters[j], letters[i]];
    }
  } while (letters.join('') === word);
  return letters.join('');
}

export function newBattle(index: number): Battle {
  const p = PUZZLES[index % PUZZLES.length];
  return {
    boss: p.boss,
    scrambledBoss: scramble(p.boss),
    clues: p.clues.map((answer) => ({ answer, scrambled: scramble(answer), guesses: [], status: 'open' })),
    bossGuesses: [],
  };
}

/** Which letters of the pool the typed letters use up. Null when a letter isn't there. */
export function usedLetters(pool: string, typed: string): boolean[] | null {
  const used = pool.split('').map(() => false);
  for (const letter of typed) {
    const i = pool.split('').findIndex((l, n) => l === letter && !used[n]);
    if (i === -1) return null;
    used[i] = true;
  }
  return used;
}

export const solvedCount = (b: Battle) => b.clues.filter((c) => c.status === 'solved').length;

/** Clues take 80 of the boss's 100 health; the Boss Word has to finish him. */
export const health = (b: Battle) => 100 - Math.round((80 * solvedCount(b)) / b.clues.length);
