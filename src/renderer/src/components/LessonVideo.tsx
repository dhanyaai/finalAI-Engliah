import { useEffect, useRef, useState } from 'react'
import Hls from 'hls.js'
import { safeVideoUrl } from '../lib/video-url'

export type VideoProvider = 'mux' | 'vimeo' | 'youtube'

export interface LessonVideoProps {
  provider?: VideoProvider
  playbackUrl?: string
  title: string
}

function youtubeEmbed(url: URL): string | null {
  const id = url.hostname.includes('youtu.be')
    ? url.pathname.slice(1)
    : (url.searchParams.get('v') ?? '')
  return /^[\w-]{6,20}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null
}

function vimeoEmbed(url: URL): string | null {
  const id = url.pathname.split('/').filter(Boolean).pop() ?? ''
  return /^\d+$/.test(id) ? `https://player.vimeo.com/video/${id}` : null
}

export function LessonVideo({
  provider,
  playbackUrl,
  title
}: LessonVideoProps): React.JSX.Element | null {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [error, setError] = useState<string | null>(null)
  const url = safeVideoUrl(playbackUrl)

  useEffect(() => {
    const video = videoRef.current
    if (!video || !url || provider !== 'mux') return
    const src = url.toString()
    if (src.endsWith('.m3u8') && Hls.isSupported()) {
      const hls = new Hls()
      hls.loadSource(src)
      hls.attachMedia(video)
      hls.on(Hls.Events.ERROR, (_event, data) => {
        if (data.fatal) setError('This video could not be loaded right now.')
      })
      return () => hls.destroy()
    }
    // Safari plays HLS natively; other browsers play direct MP4 or WebM files.
    video.src = src
    return undefined
  }, [provider, url])

  if (!url) return null

  if (provider === 'youtube' || provider === 'vimeo') {
    const embed = provider === 'youtube' ? youtubeEmbed(url) : vimeoEmbed(url)
    if (!embed) return <p className="muted">This video link is not valid.</p>
    return (
      <iframe
        className="lesson-video"
        src={embed}
        title={title}
        allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        style={{ width: '100%', aspectRatio: '16 / 9', border: 0, borderRadius: 16 }}
      />
    )
  }

  return (
    <div>
      <video
        ref={videoRef}
        className="lesson-video"
        controls
        playsInline
        preload="metadata"
        aria-label={title}
        onError={() => setError("This video could not be played. Ask a grown-up to check the video link in the lesson settings.")}
        style={{ width: '100%', borderRadius: 16, background: '#000' }}
      />
      {error && <p style={{ color: 'var(--coral)' }}>{error}</p>}
    </div>
  )
}
