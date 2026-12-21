import { useEffect, useState } from 'react'
import {
  percentScore,
  pickRandom,
  scramble,
  SCRAMBLE_WORDS,
  SENTENCES,
  shuffleWords
} from '../lib/games-logic'

async function saveScore(gameId: string, score: number): Promise<void> {
  const families = await fetch('/api/family', { credentials: 'same-origin' })
  if (!families.ok) return
  const data = (await families.json()) as { children?: Array<{ id: string }> }
  const childId = data.children?.[0]?.id
  if (!childId) return
  await fetch(`/api/family/children/${encodeURIComponent(childId)}/games/${gameId}/score`, {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ score })
  })
}

function WordScramble({ onDone }: { onDone: (score: number) => void }): React.JSX.Element {
  const [words] = useState(() => pickRandom(SCRAMBLE_WORDS, 5))
  const [round, setRound] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [answer, setAnswer] = useState('')
  const [shown, setShown] = useState(() => scramble(words[0]))
  const [feedback, setFeedback] = useState('')

  const check = (): void => {
    const right = answer.trim().toLowerCase() === words[round]
    const nextCorrect = correct + (right ? 1 : 0)
    setFeedback(right ? 'Great job!' : `Almost. The word was "${words[round]}".`)
    setCorrect(nextCorrect)
    if (round + 1 >= words.length) {
      onDone(percentScore(nextCorrect, words.length))
      return
    }
    window.setTimeout(() => {
      setRound(round + 1)
      setShown(scramble(words[round + 1]))
      setAnswer('')
      setFeedback('')
    }, 900)
  }

  return (
    <div>
      <p className="muted">
        Unscramble the letters. Round {round + 1} of {words.length}.
      </p>
      <p style={{ fontSize: 28, letterSpacing: 6, fontWeight: 700 }} aria-label="Scrambled letters">
        {shown}
      </p>
      <input
        aria-label="Your answer"
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && answer.trim()) check()
        }}
        placeholder="Type the word"
      />
      <button
        className="btn btn-primary"
        disabled={!answer.trim() || Boolean(feedback)}
        onClick={check}
        type="button"
      >
        Check
      </button>
      {feedback && <p role="status">{feedback}</p>}
    </div>
  )
}

function SentenceBuilder({ onDone }: { onDone: (score: number) => void }): React.JSX.Element {
  const [sentences] = useState(() => pickRandom(SENTENCES, 3))
  const [round, setRound] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [picked, setPicked] = useState<string[]>([])
  const [pool, setPool] = useState<string[]>(() => shuffleWords(sentences[0]))
  const [feedback, setFeedback] = useState('')

  const target = sentences[round]

  const check = (): void => {
    const right = picked.join(' ') === target
    const nextCorrect = correct + (right ? 1 : 0)
    setFeedback(right ? 'Well done!' : `Not quite. Try: "${target}"`)
    setCorrect(nextCorrect)
    if (round + 1 >= sentences.length) {
      onDone(percentScore(nextCorrect, sentences.length))
      return
    }
    window.setTimeout(() => {
      setRound(round + 1)
      setPool(shuffleWords(sentences[round + 1]))
      setPicked([])
      setFeedback('')
    }, 1200)
  }

  return (
    <div>
      <p className="muted">
        Tap the words in the right order. Round {round + 1} of {sentences.length}.
      </p>
      <div className="vocab" aria-label="Your sentence">
        {picked.length === 0 ? (
          <span className="muted">Tap words below</span>
        ) : (
          picked.map((w, i) => (
            <button
              className="word"
              key={`${w}-${i}`}
              onClick={() => {
                setPicked(picked.filter((_, idx) => idx !== i))
                setPool([...pool, w])
              }}
              type="button"
            >
              {w}
            </button>
          ))
        )}
      </div>
      <div className="vocab" style={{ marginTop: 12 }}>
        {pool.map((w, i) => (
          <button
            className="word"
            key={`${w}-${i}`}
            onClick={() => {
              setPool(pool.filter((_, idx) => idx !== i))
              setPicked([...picked, w])
            }}
            type="button"
          >
            {w}
          </button>
        ))}
      </div>
      <button
        className="btn btn-primary"
        style={{ marginTop: 12 }}
        disabled={pool.length > 0 || Boolean(feedback)}
        onClick={check}
        type="button"
      >
        Check
      </button>
      {feedback && <p role="status">{feedback}</p>}
    </div>
  )
}

export function WordGames(): React.JSX.Element {
  const [game, setGame] = useState<'scramble' | 'sentence' | null>(null)
  const [result, setResult] = useState<{ game: string; score: number } | null>(null)
  const [saveError, setSaveError] = useState('')
  const [runKey, setRunKey] = useState(0)

  useEffect(() => {
    if (!result) return
    saveScore(result.game, result.score).catch(() =>
      setSaveError('Score could not be saved. Your result is still shown here.')
    )
  }, [result])

  const finish =
    (gameId: string) =>
    (score: number): void => {
      setResult({ game: gameId, score })
      setSaveError('')
    }

  return (
    <section className="card" aria-label="Word games">
      <div className="eyebrow">Play a game</div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
        <button
          className="btn btn-light"
          onClick={() => {
            setGame('scramble')
            setResult(null)
            setRunKey((k) => k + 1)
          }}
          type="button"
        >
          Word Scramble
        </button>
        <button
          className="btn btn-light"
          onClick={() => {
            setGame('sentence')
            setResult(null)
            setRunKey((k) => k + 1)
          }}
          type="button"
        >
          Sentence Builder
        </button>
      </div>
      {game === 'scramble' && !result && (
        <WordScramble key={`s-${runKey}`} onDone={finish('word-scramble')} />
      )}
      {game === 'sentence' && !result && (
        <SentenceBuilder key={`b-${runKey}`} onDone={finish('sentence-builder')} />
      )}
      {result && (
        <div>
          <strong>Score: {result.score}%</strong>
          <p className="muted">Your best score is saved for this learner.</p>
          {saveError && <p style={{ color: 'var(--coral)' }}>{saveError}</p>}
          <button
            className="btn btn-quiet"
            onClick={() => {
              setResult(null)
              setRunKey((k) => k + 1)
            }}
            type="button"
          >
            Play again
          </button>
        </div>
      )}
    </section>
  )
}
