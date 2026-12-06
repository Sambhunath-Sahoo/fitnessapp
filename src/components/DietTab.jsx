import { meals, avoidItems } from '../data/plan.js'

export default function DietTab() {
  return (
    <div id="tab-diet" className="tab-content active">
      <div className="diet-grid">
        {meals.map((meal) => (
          <div className="meal-card" key={meal.title}>
            <div className="meal-time">{meal.time}</div>
            <div className="meal-title">{meal.title}</div>
            <ul className="meal-items">
              {meal.items.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <div className="avoid-box">
        <div className="avoid-title">❌ Strictly Avoid</div>
        <div className="avoid-items">
          {avoidItems.map((item) => (
            <span className="avoid-item" key={item}>{item}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
