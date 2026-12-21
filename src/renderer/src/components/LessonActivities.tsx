import { useState } from 'react'
import type { LessonActivity } from '@renderer/data/academy'
import { matchScore, PASS_SCORE } from '@renderer/lib/speech-match'

interface RecognitionLike {
  lang: string
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onerror: (() => void) | null
  start(): void
}
type RecognitionCtor = new () => RecognitionLike

function recognitionCtor(): RecognitionCtor | null {
  const w = window as unknown as {
    SpeechRecognition?: RecognitionCtor
    webkitSpeechRecognition?: RecognitionCtor
  }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null
}

function listen(text: string): void {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'en-US'
  utterance.rate = 0.85
  window.speechSynthesis.speak(utterance)
}

function SpeakItem({ target }: { target: string }): React.JSX.Element {
  const [score, setScore] = useState<number | null>(null)
  const [heard, setHeard] = useState('')
  const [listening, setListening] = useState(false)
  const Ctor = recognitionCtor()

  const say = (): void => {
    if (!Ctor) return
    const rec = new Ctor()
    rec.lang = 'en-US'
    setListening(true)
    rec.onresult = (event) => {
      const text = event.results[0]?.[0]?.transcript ?? ''
      setHeard(text)
      setScore(matchScore(target, text))
      setListening(false)
    }
    rec.onerror = () => setListening(false)
    rec.start()
  }

  const passed = score !== null && score >= PASS_SCORE
  return (
    <div
      style={{
        display: 'grid',
        gap: 8,
        paddingBottom: 12,
        borderBottom: '1px solid var(--line, #eee)'
      }}
    >
      <strong>“{target}”</strong>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button className="btn btn-light" onClick={() => listen(target)} type="button">
          Listen
        </button>
        <button
          className="btn btn-primary"
          disabled={!Ctor || listening}
          onClick={say}
          type="button"
        >
          {listening ? 'Listening…' : 'Say it'}
        </button>
      </div>
      {!Ctor && <span className="muted">Speaking practice works in Chrome or Edge.</span>}
      {score !== null && (
        <span role="status" style={{ color: passed ? 'var(--teal, #0f766e)' : 'var(--coral)' }}>
          {passed ? `Great! You said “${heard}”.` : `Try again. I heard “${heard || '…'}”.`}
        </span>
      )}
    </div>
  )
}

export function LessonActivities({
  activities
}: {
  activities: LessonActivity[]
}): React.JSX.Element | null {
  const speak = activities.filter((a) => a.type === 'speak' && a.answer)
  if (speak.length === 0) return null
  return (
    <section className="card" style={{ marginBottom: 16 }} aria-label="Speaking practice">
      <div className="eyebrow">Say it with Pip</div>
      <div style={{ display: 'grid', gap: 12, marginTop: 8 }}>
        {speak.map((a) => (
          <SpeakItem key={a.answer} target={a.answer as string} />
        ))}
      </div>
    </section>
  )
}
