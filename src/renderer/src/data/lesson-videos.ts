import type { LessonVideo } from './academy'

/**
 * Single-chapter videos from the LucyMax English playlist, matched by topic.
 * Compilation videos (Chapter 1 to 20, and so on) are not used here.
 * Shown as separate video sessions, not inside lessons. Hidden until CHAPTER_VIDEOS_APPROVED is true.
 */
export const CHAPTER_VIDEOS_APPROVED = true

const CHAPTER_VIDEO_IDS: Record<string, { id: string; chapters: string }> = {
  'Hello and goodbye': { id: 'by1QAoRcc-U', chapters: 'Ch.1 and Ch.2' },
  'My name is': { id: '78GhhuwR7M4', chapters: 'Ch.10' },
  Colours: { id: '7qiVlIpkIU8', chapters: 'Ch.5 and Ch.6' },
  'Numbers one to five': { id: 'lIzEzQ_G96k', chapters: 'Ch.7 and Ch.8' },
  'Food I like': { id: 'wc3A5nlIjYM', chapters: 'Ch.34' },
  'My school bag': { id: 'PSsX47Avys8', chapters: 'Ch.16' },
  'My family': { id: '-qeba0ot0L8', chapters: 'Ch.11' },
  Animals: { id: 'LX2bCvqpP-M', chapters: 'Ch.12' },
  'I can move': { id: '6T42sCTSyaw', chapters: 'Ch.20' },
  'Let’s play together': { id: 'CpkU93i3wHw', chapters: 'Ch.35' },
  'Likes and loves': { id: '8RpgMyQgK7U', chapters: 'Ch.14' },
  'My friends': { id: 'ZIZyU_STetc', chapters: 'Ch.9' },
  'Getting around': { id: '51dCFL95Lik', chapters: 'Ch.25' },
  'Asking the way': { id: 'AB1WIhfrCAQ', chapters: 'Ch.38' },
  'In a restaurant': { id: 'FwKB4HT5w-Y', chapters: 'Ch.27' },
  'Weather outside': { id: '2M_9BR21C6o', chapters: 'Ch.31' },
  'What time is it?': { id: 'GepUhzc7lxQ', chapters: 'Ch.29' }
}

export function chapterVideoFor(title: string): LessonVideo | undefined {
  const entry = CHAPTER_VIDEO_IDS[title]
  if (!entry) return undefined
  return {
    provider: 'youtube',
    assetId: entry.id,
    playbackUrl: `https://www.youtube.com/watch?v=${entry.id}`,
    thumbnailUrl: `https://i.ytimg.com/vi/${entry.id}/hqdefault.jpg`
  }
}

export const CHAPTER_VIDEO_TITLES = Object.keys(CHAPTER_VIDEO_IDS)

export interface VideoSession {
  title: string
  chapters: string
  video: LessonVideo
}

/** Separate video sessions, one per chapter, shown on their own page. Empty until approved. */
export function videoSessions(): VideoSession[] {
  if (!CHAPTER_VIDEOS_APPROVED) return []
  return CHAPTER_VIDEO_TITLES.map((title) => ({
    title,
    chapters: CHAPTER_VIDEO_IDS[title].chapters,
    video: chapterVideoFor(title)!
  }))
}
