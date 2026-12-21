import type { ChildRecord, Lesson } from '../data/academy'

export interface GameBest {
  game: string
  best: number
  plays: number
}

export interface ChildSummary {
  name: string
  level: string
  levelDone: number
  levelTotal: number
  totalDone: number
  minutes: number
  streak: number
  skills: [string, number][]
  games: GameBest[]
}

// Turns a child's stored progress into the figures a parent sees.
export function summarizeChild(child: ChildRecord, lessons: Lesson[]): ChildSummary {
  const level = child.profile.level
  const levelLessons = lessons.filter((l) => l.courseLevel === level)
  const done = new Set(child.progress.completedLessonIds)
  const raw = child.progress.skillScores as Record<string, unknown>
  const skills = Object.entries(raw).filter((entry): entry is [string, number] => typeof entry[1] === 'number')
  const gameBlock = (raw.games ?? {}) as Record<string, { best?: unknown; plays?: unknown }>
  const games = Object.entries(gameBlock).map(([game, value]) => ({
    game,
    best: Number(value?.best ?? 0),
    plays: Number(value?.plays ?? 0)
  }))
  return {
    name: child.profile.name,
    level,
    levelDone: levelLessons.filter((l) => done.has(l.id)).length,
    levelTotal: levelLessons.length,
    totalDone: child.progress.completedLessonIds.length,
    minutes: child.progress.minutes,
    streak: child.progress.streak,
    skills,
    games
  }
}
