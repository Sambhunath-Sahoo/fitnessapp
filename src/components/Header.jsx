import { stats } from '../data/plan.js'

export default function Header() {
  return (
    <header>
      <div className="header-badge">25Y · Male · Home Workout</div>
      <h1>BURN <span>BELLY</span><br />FAT PLAN</h1>
      <p className="header-sub">2 sessions/day · No gym · Skipping + Bodyweight · Indian diet</p>
      <div className="stats-row">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <div className="stat-num">{s.num}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </header>
  )
}
