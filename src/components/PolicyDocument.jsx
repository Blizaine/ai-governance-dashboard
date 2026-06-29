import { forwardRef } from 'react'
import { lookups } from '../lib/engine.js'

// Renders the full, formatted governance policy document from the assembled
// document model. `ref` exposes the root node so it can be exported to HTML.
const PolicyDocument = forwardRef(function PolicyDocument({ doc, answers }, ref) {
  const { meta, executiveSummary, riskProfile, obligations, modules, raci, timeline, nextSteps } =
    doc

  return (
    <div className="document" ref={ref}>
      {/* Cover */}
      <div className="doc-cover">
        <div className="doc-classification">{meta.classification}</div>
        <h1>{meta.title}</h1>
        <div className="doc-org">{meta.orgName}</div>
        <div className="doc-meta-grid">
          <div>
            <div className="k">Version</div>
            <div className="v">{meta.version}</div>
          </div>
          <div>
            <div className="k">Effective date</div>
            <div className="v">{meta.effectiveDate || '—'}</div>
          </div>
          <div>
            <div className="k">Governing regions</div>
            <div className="v">{meta.regions.join(', ') || '—'}</div>
          </div>
        </div>
      </div>

      {/* 1. Executive summary */}
      <h2 className="doc-h">1. Executive Summary</h2>
      <p>{executiveSummary}</p>

      {/* 2. Risk assessment profile */}
      <h2 className="doc-h">2. Risk Assessment Profile</h2>
      <p>
        The following risk dimensions were prioritised during the assessment, on a scale
        of 1 (not a concern) to 10 (critical priority).
      </p>
      <table className="doc-table">
        <thead>
          <tr>
            <th>Risk dimension</th>
            <th>Category</th>
            <th className="center">Priority</th>
            <th className="center">Band</th>
          </tr>
        </thead>
        <tbody>
          {riskProfile.map((r) => (
            <tr key={r.key}>
              <td>{r.label}</td>
              <td>{r.category}</td>
              <td className="center">{r.value}/10</td>
              <td className="center">
                <span className="pill-inline" style={{ background: r.band.color }}>
                  {r.band.label}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 3. Regulatory & legal obligations */}
      <h2 className="doc-h">3. Regulatory &amp; Legal Obligations</h2>
      {obligations.length === 0 ? (
        <p>
          No regions were selected. Identify the jurisdictions of operation to determine
          applicable obligations.
        </p>
      ) : (
        obligations.map((o) => (
          <div key={o.jurisdiction}>
            <h3 className="doc-sub">{o.jurisdiction}</h3>
            <table className="doc-table">
              <thead>
                <tr>
                  <th style={{ width: '28%' }}>Instrument</th>
                  <th>Key obligations</th>
                </tr>
              </thead>
              <tbody>
                {o.items.map((it) => (
                  <tr key={it.name}>
                    <td>
                      <strong>{it.name}</strong>
                    </td>
                    <td>{it.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))
      )}

      {/* 4. Governance policy modules */}
      <h2 className="doc-h">4. Governance Policy Modules</h2>
      <p>
        The modules below are activated and prioritised based on your risk profile and
        organisational context. Each is tagged with its assessed priority.
      </p>
      {modules.map((m) => (
        <div className="module-card" key={m.id} style={{ borderLeftColor: m.band.color }}>
          <div className="module-head">
            <span className="module-title">{m.title}</span>
            <span className="priority-tag" style={{ background: m.band.color }}>
              {m.band.label} · {m.weight}/10
            </span>
          </div>
          <p className="module-summary">{m.summary}</p>
          <ul className="module-controls">
            {m.controls.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </div>
      ))}

      {/* 5. RACI matrix */}
      <h2 className="doc-h">5. Responsibilities Matrix (RACI)</h2>
      <p>R = Responsible · A = Accountable · C = Consulted · I = Informed</p>
      <table className="doc-table">
        <thead>
          <tr>
            <th>Governance activity</th>
            {raci.roles.map((role) => (
              <th key={role} className="center">
                {role}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {raci.activities.map((a) => (
            <tr key={a.activity}>
              <td>{a.activity}</td>
              {a.raci.map((v, i) => (
                <td key={i} className={`center raci-${v}`}>
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* 6. Implementation timeline */}
      <h2 className="doc-h">6. Implementation Timeline (18 months)</h2>
      <table className="doc-table">
        <thead>
          <tr>
            <th>Phase</th>
            <th>Window</th>
            <th>Owner</th>
            <th className="center">Priority</th>
            <th>Key activities</th>
          </tr>
        </thead>
        <tbody>
          {timeline.map((p) => (
            <tr key={p.phase}>
              <td>
                <strong>{p.phase}</strong>
              </td>
              <td>{p.window}</td>
              <td>{p.owner}</td>
              <td className="center">{p.priority}</td>
              <td>
                <ul style={{ margin: 0, paddingLeft: 16 }}>
                  {p.activities.map((act, i) => (
                    <li key={i}>{act}</li>
                  ))}
                </ul>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 7. Next steps */}
      <h2 className="doc-h">7. Immediate Next Steps (first 30 days)</h2>
      <ol className="doc-ol">
        {nextSteps.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ol>

      {/* 8. Document control */}
      <h2 className="doc-h">8. Document Control</h2>
      <table className="doc-table">
        <tbody>
          <tr>
            <th style={{ width: '30%' }}>Classification</th>
            <td>{meta.classification}</td>
          </tr>
          <tr>
            <th>Version</th>
            <td>{meta.version}</td>
          </tr>
          <tr>
            <th>Effective date</th>
            <td>{meta.effectiveDate || '—'}</td>
          </tr>
          <tr>
            <th>Review cycle</th>
            <td>Annual, or upon material change to AI systems or regulation</td>
          </tr>
          <tr>
            <th>Owner</th>
            <td>AI Governance Lead</td>
          </tr>
          <tr>
            <th>Sector</th>
            <td>{lookups.sector(answers.sector)}</td>
          </tr>
        </tbody>
      </table>

      <div className="doc-footer">
        {meta.classification} · {meta.orgName} · AI Governance &amp; Legal Policy Framework
        v{meta.version} · Generated by the AI Governance Assessment Tool
      </div>
    </div>
  )
})

export default PolicyDocument
