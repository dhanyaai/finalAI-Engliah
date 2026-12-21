import { describe, expect, it } from 'vitest'
import { catalogLessons } from './academy'
import { CHAPTER_VIDEO_TITLES, CHAPTER_VIDEOS_APPROVED, chapterVideoFor } from './lesson-videos'

describe('chapter videos', () => {
  it('every mapped title matches exactly one catalog lesson', () => {
    for (const title of CHAPTER_VIDEO_TITLES) {
      const matches = catalogLessons.filter((l) => l.title === title)
      expect(matches.length, title).toBe(1)
    }
  })

  it('builds a normal https YouTube watch link for each video', () => {
    for (const title of CHAPTER_VIDEO_TITLES) {
      const video = chapterVideoFor(title)
      expect(video?.provider).toBe('youtube')
      expect(video?.playbackUrl).toMatch(/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/)
    }
  })

  it('attaches a video to every mapped lesson once approved', () => {
    expect(CHAPTER_VIDEOS_APPROVED).toBe(true)
    const withVideo = catalogLessons.filter((l) => l.video)
    expect(withVideo.length).toBe(CHAPTER_VIDEO_TITLES.length)
  })
})
