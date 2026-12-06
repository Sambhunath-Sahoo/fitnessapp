import { tips } from '../data/plan.js'

export default function TipsTab() {
  return (
    <div id="tab-tips" className="tab-content active">
      <div className="tips-grid">
        {tips.map((tip) => (
          <div className="tip-card" key={tip.title}>
            <div className="tip-icon">{tip.icon}</div>
            <div className="tip-title">{tip.title}</div>
            <div className="tip-text">{tip.text}</div>
            <div className="tip-highlight">{tip.highlight}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
