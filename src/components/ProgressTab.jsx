import { weekTrackerDays, timeline, progression } from '../data/plan.js'

export default function ProgressTab({ weekDone, onToggleWeekDay }) {
  return (
    <div id="tab-progress" className="tab-content active">
      <div className="progress-section">
        <div className="section-label">This Week — Check off completed days</div>
        <div className="week-tracker">
          {weekTrackerDays.map((d, i) => (
            <div
              className={`week-day-box${weekDone[i] ? ' done' : ''}`}
              key={d.day}
              onClick={() => onToggleWeekDay(i)}
            >
              <div className="wdb-day">{d.day}</div>
              <div className="wdb-icon">{d.icon}</div>
              <div className="wdb-label">{d.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="progress-section">
        <div className="section-label">Expected Results Timeline</div>
        <div className="timeline">
          {timeline.map((t) => (
            <div className={`timeline-item${t.active ? ' active' : ''}`} key={t.week}>
              <div className="timeline-week">{t.week}</div>
              <div className="timeline-text">{t.text}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="progress-section">
        <div className="section-label">Weekly Progression — Increase Every Week</div>
        <div className="diet-grid">
          {progression.map((p) => (
            <div className="meal-card" key={p.week}>
              <div className="meal-time">{p.week}</div>
              <div className="meal-title">{p.title}</div>
              <ul className="meal-items">
                {p.items.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
