import { describe, expect, it } from 'vitest'
import { matchScore, PASS_SCORE } from './speech-match'

describe('matchScore', () => {
  it('scores exact and close speech', () => {
    expect(matchScore('I like red apples', 'I like red apples')).toBe(100)
    expect(matchScore('I like red apples', 'i like red apples!')).toBe(100)
    expect(matchScore('I like red apples', 'I like apples')).toBe(75)
  })

  it('does not count a word twice unless it was said twice', () => {
    expect(matchScore('the the cat', 'the cat')).toBe(67)
    expect(matchScore('the the cat', 'the the cat')).toBe(100)
  })

  it('gives zero for unrelated speech', () => {
    expect(matchScore('I like red apples', 'blue car')).toBe(0)
    expect(PASS_SCORE).toBe(60)
  })
})
