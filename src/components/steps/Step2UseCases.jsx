import { CheckGroup, RadioGroup } from '../controls.jsx'
import { USE_CASES, DATA_TYPES, DECISION_IMPACT } from '../../data/formConfig.js'

export default function Step2UseCases({ answers, update }) {
  return (
    <div className="card">
      <div className="card-head">
        <div className="eyebrow">Step 2 of 5</div>
        <h2>AI use cases</h2>
        <p>What the organisation plans to do with AI, and how impactful it is.</p>
      </div>

      <CheckGroup
        label="Planned AI use cases"
        hint="(select all that apply)"
        value={answers.useCases}
        onChange={(v) => update('useCases', v)}
        options={USE_CASES}
      />

      <CheckGroup
        label="Data types involved"
        hint="(drives privacy & security priority)"
        value={answers.dataTypes}
        onChange={(v) => update('dataTypes', v)}
        options={DATA_TYPES}
      />

      <RadioGroup
        label="Decision impact level"
        hint="(how directly AI affects people)"
        value={answers.decisionImpact}
        onChange={(v) => update('decisionImpact', v)}
        options={DECISION_IMPACT}
      />
    </div>
  )
}
