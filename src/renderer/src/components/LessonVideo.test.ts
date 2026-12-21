import { describe, expect, it } from 'vitest'
import { safeVideoUrl } from '../lib/video-url'

describe('safeVideoUrl', () => {
  it('accepts https links', () => {
    expect(safeVideoUrl('https://stream.mux.com/abc.m3u8')?.hostname).toBe('stream.mux.com')
  })

  it('rejects http, javascript and invalid links', () => {
    expect(safeVideoUrl('http://example.com/a.mp4')).toBeNull()
    expect(safeVideoUrl('javascript:alert(1)')).toBeNull()
    expect(safeVideoUrl('not a url')).toBeNull()
    expect(safeVideoUrl(undefined)).toBeNull()
  })
})
