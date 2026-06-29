import { CheckGroup } from '../controls.jsx'
import { DEPLOYMENT_ENVS, AI_VENDORS, INTEGRATIONS } from '../../data/formConfig.js'

export default function Step4Infrastructure({ answers, update }) {
  return (
    <div className="card">
      <div className="card-head">
        <div className="eyebrow">Step 4 of 5</div>
        <h2>IT &amp; infrastructure</h2>
        <p>Where AI runs, which providers are used, and what it connects to.</p>
      </div>

      <CheckGroup
        label="Deployment environment"
        hint="(select all that apply)"
        value={answers.deployment}
        onChange={(v) => update('deployment', v)}
        options={DEPLOYMENT_ENVS}
      />

      <CheckGroup
        label="AI vendors &amp; model providers"
        hint="(drives third-party / vendor risk)"
        value={answers.vendors}
        onChange={(v) => update('vendors', v)}
        options={AI_VENDORS}
      />

      <CheckGroup
        label="System integrations"
        hint="(systems AI connects to)"
        value={answers.integrations}
        onChange={(v) => update('integrations', v)}
        options={INTEGRATIONS}
      />
    </div>
  )
}
