export default function DayCard({ day, isOpen, onToggle, checked, onToggleExercise }) {
  return (
    <div className={`day-card${isOpen ? ' open' : ''}`}>
      <div className="day-header" onClick={onToggle}>
        <div className="day-num">{day.num}</div>
        <div className="day-info">
          <div className="day-name">{day.name}</div>
          <div className="day-type">{day.type}</div>
        </div>
        <div className="day-tags">
          {day.tags.includes('rest') && <span className="tag tag-rest">Rest Day</span>}
          {day.tags.includes('morning') && <span className="tag tag-morning">Morning</span>}
          {day.tags.includes('evening') && <span className="tag tag-evening">Evening</span>}
        </div>
        <div className="day-toggle">+</div>
      </div>
      <div className="day-body">
        {day.sessions.map((session, sIdx) => {
          const cls = session.variant === 'rest' ? 'rest-s' : session.type
          return (
            <div className={`session ${cls}`} key={sIdx}>
              <div className={`session-title ${cls}`}>
                <span className="session-icon">{session.icon}</span> {session.title}
              </div>
              <ul className="exercise-list">
                {session.exercises.map((ex, eIdx) => {
                  const key = `${day.id}-${sIdx}-${eIdx}`
                  const isChecked = !!checked[key]
                  return (
                    <li className="exercise-item" key={key}>
                      <div className="exercise-row">
                        <div
                          className={`ex-check${isChecked ? ' checked' : ''}`}
                          onClick={() => onToggleExercise(key)}
                        >
                          {isChecked ? '✓' : ''}
                        </div>
                        <div className={`ex-name${isChecked ? ' done' : ''}`}>{ex.name}</div>
                        <div className="ex-detail">{ex.detail}</div>
                      </div>
                      {ex.video && (
                        <iframe
                          className="ex-video"
                          src={`https://www.youtube.com/embed/${ex.video}`}
                          title={ex.name}
                          loading="lazy"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          )
        })}
      </div>
    </div>
  )
}
