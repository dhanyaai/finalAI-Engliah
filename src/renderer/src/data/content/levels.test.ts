import { describe, expect, it } from 'vitest'
import { catalogLessons, courses } from '@renderer/data/academy'
import { a1Lessons } from './a1'
import { a2Lessons } from './a2'
import { b1Lessons } from './b1'
import { b2Lessons } from './b2'
import { c1Lessons } from './c1'

const written = [...a1Lessons, ...a2Lessons, ...b1Lessons, ...b2Lessons, ...c1Lessons]

describe('written course content', () => {
  it('has exactly one written lesson for every catalog lesson, A1 to C1', () => {
    for (const course of courses.filter((c) => c.level !== 'Pre-A1')) {
      const catalog = catalogLessons.filter((l) => l.courseLevel === course.level)
      const writtenForLevel = written.filter((l) => l.courseLevel === course.level)
      expect(writtenForLevel.length, course.level).toBe(course.lessonCount)
      expect(catalog.length, course.level).toBe(course.lessonCount)
      for (const lesson of writtenForLevel) {
        const found = catalog.find((c) => c.id === lesson.id)
        expect(found?.title, lesson.id).toBe(lesson.title)
      }
    }
  })

  it('gives every lesson a vocabulary list, speaking prompts and a quick check with a correct answer', () => {
    for (const lesson of written) {
      expect(lesson.vocabulary.length, lesson.id).toBeGreaterThanOrEqual(3)
      expect(lesson.activities?.length, lesson.id).toBeGreaterThanOrEqual(2)
      expect(lesson.assessment?.options, lesson.id).toContain(lesson.assessment?.answer)
    }
  })

  it('keeps every lesson in draft until reviewed', () => {
    for (const lesson of written) expect(lesson.reviewState, lesson.id).toBe('draft')
  })
})
