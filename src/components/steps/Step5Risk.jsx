import RiskSlider from '../RiskSlider.jsx'
import { RISK_DIMENSIONS } from '../../data/formConfig.js'

// Group the ten dimensions by category for display.
const CATEGORIES = ['Legal', 'IT', 'Ethics']

export default function Step5Risk({ answers, updateRisk }) {
  const risk = answers.risk || {}

  return (
    <div className="card">
      <div className="card-head">
        <div className="eyebrow">Step 5 of 5</div>
        <h2>Risk priorities</h2>
        <p>
          Drag each dimension from 1 (not a concern) to 10 (critical priority). These
          weights determine which policy modules are emphasised in the generated
          framework.
        </p>
      </div>

      {CATEGORIES.map((cat) => {
        const dims = RISK_DIMENSIONS.filter((d) => d.category === cat)
        return (
          <div className="risk-category" key={cat}>
            <div className="risk-category-title">{cat}</div>
            {dims.map((d) => (
              <RiskSlider
                key={d.key}
                dimension={d}
                value={risk[d.key]}
                onChange={(v) => updateRisk(d.key, v)}
              />
            ))}
          </div>
        )
      })}
    </div>
  )
}
