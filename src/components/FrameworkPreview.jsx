import RiskBarChart from './RiskBarChart.jsx'
import { selectModules, riskChartData, summaryMetrics } from '../lib/engine.js'

// Live, adaptive preview of the governance framework derived from answers.
export default function FrameworkPreview({ answers }) {
  const modules = selectModules(answers)
  const chart = riskChartData(answers)
  const m = summaryMetrics(answers)

  return (
    <div className="card">
      <div className="card-head">
        <div className="eyebrow">Tailored result</div>
        <h2>Your AI governance framework</h2>
        <p>
          Generated from your profile and risk priorities. Adjust earlier steps to see
          this update.
        </p>
      </div>

      <div className="metrics-row">
        <Metric value={m.activeModules} label="Priority policy modules" />
        <Metric value={m.criticalRisks} label="Critical risks" />
        <Metric value={m.highRisks} label="High risks" />
        <Metric value={`${m.avgRisk}`} label="Avg. risk priority" />
        <Metric value={m.regions} label="Regions in scope" />
      </div>

      <div className="section-title">Risk priority weighting</div>
      <RiskBarChart data={chart} />

      <div className="section-title">
        Recommended policy modules ({modules.length})
      </div>
      {modules.length === 0 ? (
        <p style={{ color: 'var(--text-soft)' }}>
          No modules reached the priority threshold. Raise the relevant risk sliders in
          Step 5 to activate policy modules.
        </p>
      ) : (
        <div className="module-list">
          {modules.map((mod) => (
            <div
              className="module-card"
              key={mod.id}
              style={{ borderLeftColor: mod.band.color }}
            >
              <div className="module-head">
                <span className="module-title">{mod.title}</span>
                <span className="priority-tag" style={{ background: mod.band.color }}>
                  {mod.band.label} · {mod.weight}/10
                </span>
              </div>
              <p className="module-summary">{mod.summary}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function Metric({ value, label }) {
  return (
    <div className="metric">
      <div className="metric-value">{value}</div>
      <div className="metric-label">{label}</div>
    </div>
  )
}
