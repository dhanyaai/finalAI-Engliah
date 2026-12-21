import { useState } from 'react'
import { catalogLessons, courses, lessonStates } from '@renderer/data/academy'
import { courseProgress } from '@renderer/lib/course-progress'

export interface CourseBrowserProps {
  completedIds: string[]
  onOpen: (lessonId: string) => void
}

export function CourseBrowser({ completedIds, onOpen }: CourseBrowserProps): React.JSX.Element {
  const [levelName, setLevelName] = useState<string | null>(null)
  const states = lessonStates(completedIds)
  const course = courses.find((c) => c.level === levelName)

  if (!course) {
    return (
      <div className="courses-screen">
        <p className="courses-intro">
          A six-level path from first words to fluent expression. Pick a world to explore.
        </p>
        <div className="course-grid">
          {courses.map((c) => {
            const progress = courseProgress(c, completedIds)
            return (
              <article className="course-tile" key={c.level} style={{ background: c.color }}>
                <div className="course-tile-top">
                  <span className="pill">{c.level}</span>
                  <h3>{c.title}</h3>
                  <p>{c.description}</p>
                </div>
                <div className="course-tile-body">
                  <span className="muted">
                    {progress.done} of {progress.total} lessons done
                  </span>
                  <button
                    className="btn btn-primary course-tile-cta"
                    onClick={() => setLevelName(c.level)}
                    type="button"
                  >
                    Open course
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div className="courses-screen">
      <button className="btn btn-light" onClick={() => setLevelName(null)} type="button">
        Back to courses
      </button>
      <h2>
        {course.level}: {course.title}
      </h2>
      <p className="courses-intro">
        Lessons unlock one after another. Finish one to open the next.
      </p>
      {course.units.map((unit) => {
        const lessons = catalogLessons.filter(
          (l) => l.unitId === unit.id && l.courseLevel === course.level
        )
        return (
          <section className="card" key={unit.id} style={{ marginBottom: 16 }}>
            <h3>{unit.title}</h3>
            <ol style={{ paddingLeft: 0, listStyle: 'none', display: 'grid', gap: 8 }}>
              {lessons.map((lesson) => {
                const state = states[lesson.id]
                return (
                  <li
                    key={lesson.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 12,
                      alignItems: 'center'
                    }}
                  >
                    <span>{lesson.title}</span>
                    {state === 'locked' ? (
                      <span className="muted">Locked: finish the previous lesson</span>
                    ) : (
                      <button
                        className={state === 'done' ? 'btn btn-quiet' : 'btn btn-primary'}
                        onClick={() => onOpen(lesson.id)}
                        type="button"
                      >
                        {state === 'done' ? 'Review' : 'Start'}
                      </button>
                    )}
                  </li>
                )
              })}
            </ol>
          </section>
        )
      })}
    </div>
  )
}
