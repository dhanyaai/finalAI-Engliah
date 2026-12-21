import { describe, expect, it } from 'vitest'
import { catalogLessons } from '@renderer/data/academy'
import { preA1Lessons } from './pre-a1'

describe('Pre-A1 written lessons', () => {
  it('replace the generated placeholders in the catalog', () => {
    const pre = catalogLessons.filter((l) => l.courseLevel === 'Pre-A1')
    expect(pre).toHaveLength(18)
    for (const written of preA1Lessons) {
      const found = pre.find((l) => l.id === written.id)
      expect(found?.title).toBe(written.title)
      expect(found?.activities?.length).toBeGreaterThan(0)
    }
  })

  it('stay drafts until an educator and age-safety reviewer approve them', () => {
    for (const lesson of preA1Lessons) {
      expect(lesson.reviewState).toBe('draft')
      expect(lesson.review).toEqual({ educatorApproved: false, ageSafetyApproved: false })
    }
  })
})

describe('lesson order', () => {
  it('unlocks lessons one after another', async () => {
    const { lessonStates, nextLessonId } = await import('@renderer/data/academy')
    const states = lessonStates(['prea1-p1-01'])
    expect(states['prea1-p1-01']).toBe('done')
    expect(states['prea1-p1-02']).toBe('open')
    expect(states['prea1-p1-03']).toBe('locked')
    expect(nextLessonId(['prea1-p1-01'])).toBe('prea1-p1-02')
  })
})
