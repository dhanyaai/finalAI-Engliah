import { describe, expect, it } from 'vitest'
import { levelForScore, PLACEMENT_QUESTIONS } from './placement'

describe('levelForScore', () => {
  it('maps scores to levels from Pre-A1 to C1', () => {
    expect(levelForScore(0)).toBe('Pre-A1')
    expect(levelForScore(1)).toBe('Pre-A1')
    expect(levelForScore(2)).toBe('A1')
    expect(levelForScore(4)).toBe('B1')
    expect(levelForScore(6)).toBe('C1')
  })

  it('has answers that appear among its options', () => {
    for (const q of PLACEMENT_QUESTIONS) expect(q.options).toContain(q.answer)
  })
})
