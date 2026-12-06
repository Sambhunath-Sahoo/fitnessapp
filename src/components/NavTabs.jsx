const TABS = [
  { id: 'week', label: '📅 Weekly Plan' },
  { id: 'diet', label: '🥗 Diet Plan' },
  { id: 'tips', label: '⚡ Tips' },
  { id: 'progress', label: '📈 Progress' },
]

export default function NavTabs({ active, setActive }) {
  return (
    <nav className="nav-tabs">
      {TABS.map((t) => (
        <button
          key={t.id}
          className={`tab-btn${active === t.id ? ' active' : ''}`}
          onClick={() => setActive(t.id)}
        >
          {t.label}
        </button>
      ))}
    </nav>
  )
}
