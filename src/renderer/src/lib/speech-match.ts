const normalize = (text: string): string[] =>
  text
    .toLowerCase()
    .replace(/[^a-z' ]+/g, ' ')
    .split(/\s+/)
    .filter(Boolean)

/** Percentage of the target words the child said (order-free, repeats counted). */
export function matchScore(target: string, spoken: string): number {
  const wanted = normalize(target)
  if (wanted.length === 0) return 0
  const heard = normalize(spoken)
  let matched = 0
  for (const word of wanted) {
    const index = heard.indexOf(word)
    if (index !== -1) {
      matched += 1
      heard.splice(index, 1)
    }
  }
  return Math.round((matched / wanted.length) * 100)
}

/** A child counts as having said the sentence at or above this score. */
export const PASS_SCORE = 60
