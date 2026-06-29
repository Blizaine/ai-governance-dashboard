// Horizontal bar chart of risk-priority weights. Pure CSS bars (no chart
// dependency) so the build stays light and the repo easy to share.
export default function RiskBarChart({ data }) {
  return (
    <div className="chart">
      {data.map((d) => (
        <div className="chart-row" key={d.key}>
          <span className="chart-label">{d.label}</span>
          <div className="chart-track">
            <div
              className="chart-bar"
              style={{ width: `${(d.value / 10) * 100}%`, background: d.band.color }}
            />
          </div>
          <span className="chart-num" style={{ color: d.band.color }}>
            {d.value}
          </span>
        </div>
      ))}
    </div>
  )
}
