import { describe, expect, it } from 'vitest'
import { catalogLessons } from './academy'
import { CHAPTER_VIDEO_TITLES, chapterVideoFor, videoSessions } from './lesson-videos'

describe('chapter videos', () => {
  it('every mapped title matches exactly one catalog lesson', () => {
    for (const title of CHAPTER_VIDEO_TITLES) {
      expect(catalogLessons.filter((l) => l.title === title).length, title).toBe(1)
    }
  })

  it('builds a normal https YouTube watch link for each video', () => {
    for (const title of CHAPTER_VIDEO_TITLES) {
      const video = chapterVideoFor(title)
      expect(video?.provider).toBe('youtube')
      expect(video?.playbackUrl).toMatch(/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/)
    }
  })

  it('lists one separate video session per chapter video', () => {
    const sessions = videoSessions()
    expect(sessions.length).toBe(CHAPTER_VIDEO_TITLES.length)
    expect(new Set(sessions.map((s) => s.video.playbackUrl)).size).toBe(sessions.length)
  })

  it('does not attach videos to lessons', () => {
    expect(catalogLessons.some((l) => l.video?.playbackUrl)).toBe(false)
  })
})
