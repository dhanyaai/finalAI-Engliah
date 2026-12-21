import { describe, expect, it } from 'vitest'
import { percentScore, scramble, SCRAMBLE_WORDS } from '../lib/games-logic'

describe('scramble', () => {
  it('keeps the same letters but changes the order', () => {
    for (const word of SCRAMBLE_WORDS) {
      const shuffled = scramble(word, () => 0.42)
      expect(shuffled.split('').sort().join('')).toBe(word.split('').sort().join(''))
    }
  })

  it('never returns the original word for words with distinct letters', () => {
    expect(scramble('apple', () => 0)).not.toBe('apple')
  })
})

describe('percentScore', () => {
  it('rounds the share of correct answers', () => {
    expect(percentScore(2, 3)).toBe(67)
    expect(percentScore(5, 5)).toBe(100)
    expect(percentScore(0, 0)).toBe(0)
  })
})
