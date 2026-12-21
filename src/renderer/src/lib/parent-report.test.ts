import { describe, expect, it } from 'vitest'
import { summarizeChild } from './parent-report'
import { catalogLessons } from '../data/academy'
import type { ChildRecord } from '../data/academy'

const child: ChildRecord = {
  id: 'c1',
  profile: { name: 'Asha', ageBand: '9–12', level: 'A1', dailyGoalMinutes: 15 } as ChildRecord['profile'],
  progress: {
    completedLessonIds: ['a1-a1-01', 'a1-a1-02', 'prea1-p1-01'],
    minutes: 42,
    streak: 3,
    skillScores: { Speaking: 16, games: { 'word-scramble': { best: 80, plays: 2 } } } as unknown as Record<string, number>,
    assessments: []
  }
}

describe('summarizeChild', () => {
  it('counts lessons done in the child level and in total', () => {
    const s = summarizeChild(child, catalogLessons)
    expect(s.levelDone).toBe(2)
    expect(s.levelTotal).toBe(catalogLessons.filter((l) => l.courseLevel === 'A1').length)
    expect(s.totalDone).toBe(3)
  })

  it('lists numeric skills and game bests separately', () => {
    const s = summarizeChild(child, catalogLessons)
    expect(s.skills).toEqual([['Speaking', 16]])
    expect(s.games).toEqual([{ game: 'word-scramble', best: 80, plays: 2 }])
    expect(s.minutes).toBe(42)
    expect(s.streak).toBe(3)
  })
})
