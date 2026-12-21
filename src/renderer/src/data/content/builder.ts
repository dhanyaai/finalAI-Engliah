import type { Lesson, ReviewState } from '../academy'

/** One written lesson, before it becomes a catalog lesson. */
export interface Draft {
  unit: string
  title: string
  objective: string
  vocabulary: string[]
  sentences: string[]
  prompt: string
  answer: string
  options: string[]
}

export function draft(
  unit: string,
  title: string,
  objective: string,
  vocabulary: string[],
  sentences: string[],
  prompt: string,
  answer: string,
  options: string[]
): Draft {
  return { unit, title, objective, vocabulary, sentences, prompt, answer, options }
}

/**
 * Turns drafts into catalog lessons. Ids follow the catalog pattern,
 * for example a1-a1-01, so each lesson replaces the placeholder with the same id.
 */
export function buildLessons(level: string, duration: number, type: string, drafts: Draft[]): Lesson[] {
  const counts = new Map<string, number>()
  return drafts.map((d) => {
    const number = (counts.get(d.unit) ?? 0) + 1
    counts.set(d.unit, number)
    return {
      id: `${level.toLowerCase().replace('-', '')}-${d.unit}-${String(number).padStart(2, '0')}`,
      courseLevel: level,
      unitId: d.unit,
      title: d.title,
      objective: d.objective,
      duration,
      type,
      status: 'Draft',
      vocabulary: d.vocabulary,
      transcript: d.sentences.join(' '),
      activities: d.sentences.map((s) => ({ type: 'speak' as const, prompt: `Say: “${s}”`, answer: s })),
      assessment: { prompt: d.prompt, answer: d.answer, options: d.options },
      reviewState: 'draft' as ReviewState,
      review: { educatorApproved: false, ageSafetyApproved: false }
    }
  })
}
