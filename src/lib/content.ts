// Copy follows the game repo (~/code/games/boss-word): regions and lines from src/data/bosses.ts,
// levels from src/utils/difficulty.ts, prices and payouts from src/utils/rewards.ts and difficulty.ts.

export const LEVELS = [
  { name: 'Easy', region: 'Slime Meadow', color: '#6fae48', letters: 6, clues: 6, clueGuesses: 3, bossGuesses: 4, colors: 'All four' },
  { name: 'Medium', region: 'Windmill Hills', color: '#e8b144', letters: 7, clues: 7, clueGuesses: 3, bossGuesses: 4, colors: 'All four' },
  { name: 'Hard', region: 'Twilight Marsh', color: '#2f9290', letters: 8, clues: 8, clueGuesses: 3, bossGuesses: 4, colors: 'All four' },
  { name: 'Expert', region: 'Crystal Caves', color: '#7384d6', letters: 8, clues: 8, clueGuesses: 2, bossGuesses: 3, colors: 'All four' },
  { name: 'Master', region: 'Frost Peaks', color: '#a9bbe3', letters: 8, clues: 7, clueGuesses: 2, bossGuesses: 3, colors: 'No orange' },
  { name: 'Legendary', region: 'Dragon Ridge', color: '#d0466a', letters: 8, clues: 6, clueGuesses: 2, bossGuesses: 2, colors: 'No orange' },
  { name: 'Nightmare', region: 'Burning Castle', color: '#e5532d', letters: 8, clues: 5, clueGuesses: 1, bossGuesses: 2, colors: 'Green and gray only' },
] as const;

export const TILES = [
  { color: 'green', name: 'Green', meaning: 'Right letter, right spot' },
  { color: 'orange', name: 'Orange', meaning: 'Right letter, one spot away' },
  { color: 'yellow', name: 'Yellow', meaning: 'In the word, farther away' },
  { color: 'gray', name: 'Gray', meaning: 'Not in the word' },
] as const;

export const FAQ = [
  {
    q: 'Is Boss Word free?',
    a: 'Yes. Boss Word is free to download and play on iPhone and Android, with no ads. You earn coins by playing. An optional bag of coins is the only thing for sale.',
  },
  {
    q: 'How do you play Boss Word?',
    a: 'Unscramble five-letter clue words. Each one you solve hits the boss and reveals a letter of the hidden Boss Word. The letters arrive scrambled, so you still have to work out the word. Guess it before you run out of hearts and the boss is knocked out.',
  },
  {
    q: 'Is Boss Word like Wordle?',
    a: 'The colored tiles will feel familiar, but you start with scrambled letters, not a blank row. An extra color, orange, tells you a letter is just one spot away. And every word you solve builds toward one bigger word. You can play as many battles as you like, not just one a day.',
  },
  {
    q: 'Can I play Boss Word offline?',
    a: 'Yes. The word lists are in the app, so battles and mini-games work without an internet connection. You only need one to buy coins or back up your game.',
  },
  {
    q: 'How hard does it get?',
    a: 'There are seven levels, from Easy to Nightmare. Every two wins in a row moves you up one. Words get longer and less familiar, guesses get fewer, and from Master up the tile colors start to disappear.',
  },
  {
    q: 'What happens when I lose?',
    a: 'Your streak ends and you drop back to your last checkpoint: Master if you’ve beaten it, then Hard, otherwise Easy. You keep the coins from every clue you solved.',
  },
] as const;
