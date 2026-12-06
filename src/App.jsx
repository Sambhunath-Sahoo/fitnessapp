import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import NavTabs from './components/NavTabs.jsx'
import WeekTab from './components/WeekTab.jsx'
import DietTab from './components/DietTab.jsx'
import TipsTab from './components/TipsTab.jsx'
import ProgressTab from './components/ProgressTab.jsx'
import ThemeSwitcher from './components/ThemeSwitcher.jsx'
import SetupSwitcher from './components/SetupSwitcher.jsx'
import { days, gymDays } from './data/plan.js'

function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved !== null ? JSON.parse(saved) : initial
    } catch {
      return initial
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* ignore */
    }
  }, [key, value])

  return [value, setValue]
}

export default function App() {
  const [activeTab, setActiveTab] = useState('week')
  const [theme, setTheme] = useLocalStorage('fitness-theme', 'dark')
  const [openDay, setOpenDay] = useState('day1')
  const [checked, setChecked] = useLocalStorage('fitness-checked', {})
  const [weekDone, setWeekDone] = useLocalStorage('fitness-week-done', Array(7).fill(false))
  const [setup, setSetup] = useLocalStorage('fitness-setup', 'home')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme === 'dark' ? '' : theme)
  }, [theme])

  useEffect(() => {
    setOpenDay(setup === 'gym' ? 'gday1' : 'day1')
  }, [setup])

  const toggleExercise = (key) => {
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const toggleWeekDay = (i) => {
    setWeekDone((prev) => {
      const next = [...prev]
      next[i] = !next[i]
      return next
    })
  }

  return (
    <>
      <SetupSwitcher setup={setup} setSetup={setSetup} />
      <ThemeSwitcher theme={theme} setTheme={setTheme} />
      <div className="container">
        <Header setup={setup} />
        <NavTabs active={activeTab} setActive={setActiveTab} />

        {activeTab === 'week' && (
          <WeekTab
            days={setup === 'gym' ? gymDays : days}
            openDay={openDay}
            setOpenDay={setOpenDay}
            checked={checked}
            onToggleExercise={toggleExercise}
          />
        )}
        {activeTab === 'diet' && <DietTab />}
        {activeTab === 'tips' && <TipsTab />}
        {activeTab === 'progress' && (
          <ProgressTab weekDone={weekDone} onToggleWeekDay={toggleWeekDay} />
        )}
      </div>

      <footer>
        <p>Repeat this same week every week · Increase intensity progressively · <span>Consistency = Results</span></p>
      </footer>
    </>
  )
}
