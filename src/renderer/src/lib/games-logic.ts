export const SCRAMBLE_WORDS = [
  'apple',
  'happy',
  'school',
  'rabbit',
  'water',
  'garden',
  'friend',
  'banana'
]

export const SENTENCES = [
  'I like red apples',
  'The dog can run fast',
  'We play in the park',
  'She has a blue ball',
  'He drinks cold milk'
]

/** Returns `count` items picked at random from `items`, without repeats. */
export function pickRandom<T>(
  items: readonly T[],
  count: number,
  random: () => number = Math.random
): T[] {
  const copy = items.slice()
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy.slice(0, count)
}

/** Returns a scrambled copy that is never identical to the original word. */
export function scramble(word: string, random: () => number = Math.random): string {
  const letters = word.split('')
  for (let attempt = 0; attempt < 10; attempt += 1) {
    for (let i = letters.length - 1; i > 0; i -= 1) {
      const j = Math.floor(random() * (i + 1))
      ;[letters[i], letters[j]] = [letters[j], letters[i]]
    }
    if (letters.join('') !== word) break
  }
  return letters.join('')
}

/** Percentage score for a finished game (0–100). */
export function percentScore(correct: number, total: number): number {
  return total === 0 ? 0 : Math.round((correct / total) * 100)
}

export function shuffleWords(sentence: string, random: () => number = Math.random): string[] {
  return pickRandom(sentence.split(' '), Number.MAX_SAFE_INTEGER, random)
}
