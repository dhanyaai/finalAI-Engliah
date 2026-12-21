import { catalogLessons, type Course } from '@renderer/data/academy'

/** Counts finished lessons in a course, e.g. "3 of 18 done". */
export function courseProgress(
  course: Course,
  completedIds: string[]
): { done: number; total: number } {
  const lessons = catalogLessons.filter((l) => l.courseLevel === course.level)
  return { done: lessons.filter((l) => completedIds.includes(l.id)).length, total: lessons.length }
}
