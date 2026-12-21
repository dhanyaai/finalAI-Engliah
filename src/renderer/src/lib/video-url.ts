/** Only https links are ever embedded or loaded, so a bad link can't load local or insecure content. */
export function safeVideoUrl(value: string | undefined): URL | null {
  if (!value) return null
  try {
    const url = new URL(value.trim())
    return url.protocol === 'https:' ? url : null
  } catch {
    return null
  }
}
