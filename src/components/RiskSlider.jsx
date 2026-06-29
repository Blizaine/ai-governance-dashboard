import { riskBand } from '../data/formConfig.js'

// A single labelled, colour-coded risk slider (1–10) with a live band badge.
export default function RiskSlider({ dimension, value, onChange }) {
  const band = riskBand(value)
  // Fill the track up to the current value in the band colour.
  const pct = ((value - 1) / 9) * 100
  const trackStyle = {
    background: `linear-gradient(90deg, ${band.color} 0%, ${band.color} ${pct}%, var(--surface-3) ${pct}%, var(--surface-3) 100%)`,
  }

  return (
    <div className="slider-row">
      <div className="slider-head">
        <span className="slider-name">{dimension.label}</span>
        <span className="slider-badge" style={{ background: band.color }}>
          {band.label}
        </span>
      </div>
      <p className="slider-help">{dimension.help}</p>
      <div className="slider-control">
        <input
          type="range"
          min="1"
          max="10"
          step="1"
          value={value}
          style={trackStyle}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label={dimension.label}
        />
        <span className="slider-value">{value}</span>
      </div>
    </div>
  )
}
