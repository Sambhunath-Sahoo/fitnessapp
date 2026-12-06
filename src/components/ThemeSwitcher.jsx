import { useEffect, useRef, useState } from 'react'
import { themes } from '../data/plan.js'

export default function ThemeSwitcher({ theme, setTheme }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  const current = themes.find((t) => t.id === theme) ?? themes[0]

  return (
    <div className="theme-switcher" ref={ref}>
      <button className="theme-toggle-btn" onClick={() => setOpen((o) => !o)}>
        <span className="theme-dot" style={{ background: current.accent }}></span>
        <span>{current.name}</span> ▾
      </button>
      <div className={`theme-panel${open ? ' open' : ''}`}>
        <div className="theme-panel-label">Choose Theme</div>
        {themes.map((t) => (
          <div
            key={t.id}
            className={`theme-option${theme === t.id ? ' active' : ''}`}
            onClick={() => { setTheme(t.id); setOpen(false) }}
          >
            <div className="theme-swatch" style={{ background: `linear-gradient(135deg, ${t.bg} 50%, ${t.accent} 50%)` }}></div>
            <div>
              <div className="theme-option-name">{t.name}</div>
              <div className="theme-option-sub">{t.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
