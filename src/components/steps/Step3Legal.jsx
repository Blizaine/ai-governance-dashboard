import { CheckGroup, RadioGroup } from '../controls.jsx'
import { REGULATIONS, MATURITY_LEVELS } from '../../data/formConfig.js'

export default function Step3Legal({ answers, update }) {
  return (
    <div className="card">
      <div className="card-head">
        <div className="eyebrow">Step 3 of 5</div>
        <h2>Legal &amp; compliance</h2>
        <p>Which regulations apply, and how mature governance is today.</p>
      </div>

      <CheckGroup
        label="Applicable regulations &amp; frameworks"
        hint="(select all that apply)"
        value={answers.regulations}
        onChange={(v) => update('regulations', v)}
        options={REGULATIONS}
      />

      <RadioGroup
        label="Current AI governance maturity"
        value={answers.maturity}
        onChange={(v) => update('maturity', v)}
        options={MATURITY_LEVELS}
      />
    </div>
  )
}
