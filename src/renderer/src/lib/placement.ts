export interface PlacementQuestion {
  prompt: string
  options: string[]
  answer: string
}

/** Six questions, rising in difficulty from Pre-A1 to B2 grammar. */
export const PLACEMENT_QUESTIONS: PlacementQuestion[] = [
  {
    prompt: 'What do you say when you meet someone?',
    options: ['Hello', 'Goodbye', 'Blue'],
    answer: 'Hello'
  },
  { prompt: 'I ___ a student.', options: ['am', 'is', 'are'], answer: 'am' },
  { prompt: 'She ___ to school every day.', options: ['go', 'goes', 'going'], answer: 'goes' },
  { prompt: 'Yesterday I ___ to the park.', options: ['go', 'went', 'gone'], answer: 'went' },
  {
    prompt: 'If it rains tomorrow, we ___ at home.',
    options: ['will stay', 'stayed', 'stay'],
    answer: 'will stay'
  },
  { prompt: 'I wish I ___ more time.', options: ['have', 'had', 'will have'], answer: 'had' }
]

const LEVELS = ['Pre-A1', 'A1', 'A2', 'B1', 'B2', 'C1'] as const

/** Maps the number of correct answers (0–6) to a starting level. */
export function levelForScore(correct: number): string {
  const index = Math.min(LEVELS.length - 1, Math.max(0, correct - 1))
  return LEVELS[index]
}
