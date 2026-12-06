import { stats, setupCopy } from '../data/plan.js'

export default function Header({ setup }) {
  const copy = setupCopy[setup] ?? setupCopy.home
  return (
    <header>
      <div className="header-badge">{copy.badge}</div>
      <h1>BURN <span>BELLY</span><br />FAT PLAN</h1>
      <p className="header-sub">{copy.sub}</p>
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
