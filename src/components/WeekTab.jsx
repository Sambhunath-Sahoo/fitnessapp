import { days } from '../data/plan.js'
import DayCard from './DayCard.jsx'

export default function WeekTab({ openDay, setOpenDay, checked, onToggleExercise }) {
  return (
    <div id="tab-week" className="tab-content active">
      {days.map((day) => (
        <DayCard
          key={day.id}
          day={day}
          isOpen={openDay === day.id}
          onToggle={() => setOpenDay(openDay === day.id ? null : day.id)}
          checked={checked}
          onToggleExercise={onToggleExercise}
        />
      ))}
    </div>
  )
}
