export type Color = 'green' | 'orange' | 'yellow' | 'gray';

/**
 * Score a guessed word against the answer using the same rules as the
 * five‑letter word rounds. Letters in the correct spot are green, letters one
 * position away are orange, misplaced letters are yellow and incorrect letters
 * are gray.
 */
export function scoreGuess(guess: string, answer: string): Color[] {
  const result: Color[] = Array(guess.length).fill('gray');
  const answerLetters = answer.split('');

  // First pass – correct letters in the correct spot.
  for (let i = 0; i < guess.length; i++) {
    if (guess[i] === answer[i]) {
      result[i] = 'green';
      answerLetters[i] = '';
    }
  }

  // Second pass – letters that are close or in the word.
  for (let i = 0; i < guess.length; i++) {
    if (result[i] !== 'green') {
      const leftIndex = i > 0 ? i - 1 : -1;
      const rightIndex = i + 1 < answer.length ? i + 1 : -1;
      if (leftIndex !== -1 && answerLetters[leftIndex] === guess[i]) {
        result[i] = 'orange';
        answerLetters[leftIndex] = '';
      } else if (rightIndex !== -1 && answerLetters[rightIndex] === guess[i]) {
        result[i] = 'orange';
        answerLetters[rightIndex] = '';
      } else {
        const idx = answerLetters.indexOf(guess[i]);
        if (idx !== -1) {
          result[i] = 'yellow';
          answerLetters[idx] = '';
        }
      }
    }
  }

  return result;
}

/**
 * Variant scoring that disables the 'orange' state.
 * Behaves like scoreGuess but only returns green, yellow, or gray.
 *
 * Rules:
 * - Exact matches → green (consumed)
 * - Any other position in the word → yellow (consumed)
 * - Not in the word → gray
 */
export function scoreGuessNoOrange(guess: string, answer: string): Color[] {
  const result: Color[] = Array(guess.length).fill('gray');
  const answerLetters = answer.split('');

  // First pass – correct letters in the correct spot.
  for (let i = 0; i < guess.length; i++) {
    if (guess[i] === answer[i]) {
      result[i] = 'green';
      answerLetters[i] = '';
    }
  }

  // Second pass – letters elsewhere in the word (yellow only, no orange).
  for (let i = 0; i < guess.length; i++) {
    if (result[i] !== 'green') {
      const idx = answerLetters.indexOf(guess[i]);
      if (idx !== -1) {
        result[i] = 'yellow';
        answerLetters[idx] = '';
      }
    }
  }

  return result;
}

/**
 * Variant scoring that only returns green or gray.
 * Behaves like scoreGuess but disables both orange and yellow states.
 *
 * Rules:
 * - Exact matches → green
 * - Otherwise → gray
 */
export function scoreGuessGreenOnly(guess: string, answer: string): Color[] {
  const result: Color[] = Array(guess.length).fill('gray');

  for (let i = 0; i < guess.length; i++) {
    if (guess[i] === answer[i]) {
      result[i] = 'green';
    }
  }

  return result;
}
