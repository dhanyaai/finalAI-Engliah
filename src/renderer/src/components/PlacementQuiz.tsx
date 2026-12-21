import { useState } from 'react'
import { levelForScore, PLACEMENT_QUESTIONS } from '@renderer/lib/placement'

export function PlacementQuiz({
  level,
  onResult
}: {
  level: string
  onResult: (level: string) => void
}): React.JSX.Element {
  const [index, setIndex] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [result, setResult] = useState<string | null>(null)

  const answer = (option: string): void => {
    const nextCorrect = correct + (option === PLACEMENT_QUESTIONS[index].answer ? 1 : 0)
    if (index + 1 >= PLACEMENT_QUESTIONS.length) {
      setResult(levelForScore(nextCorrect))
      setCorrect(nextCorrect)
      return
    }
    setCorrect(nextCorrect)
    setIndex(index + 1)
  }

  if (result) {
    return (
      <div className="field">
        <strong>Suggested starting level: {result}</strong>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
          <button className="btn btn-primary" onClick={() => onResult(result)} type="button">
            Use {result}
          </button>
          <button
            className="btn btn-light"
            onClick={() => {
              setResult(null)
              setIndex(0)
              setCorrect(0)
            }}
            type="button"
          >
            Take it again
          </button>
        </div>
      </div>
    )
  }

  const question = PLACEMENT_QUESTIONS[index]
  return (
    <div className="field">
      <span>
        Quick placement: question {index + 1} of {PLACEMENT_QUESTIONS.length}
      </span>
      <strong style={{ margin: '8px 0' }}>{question.prompt}</strong>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {question.options.map((option) => (
          <button className="choice" key={option} onClick={() => answer(option)} type="button">
            {option}
          </button>
        ))}
      </div>
      <span className="muted">Current level: {level}</span>
    </div>
  )
}
