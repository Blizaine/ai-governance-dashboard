import { TextField, SelectField, CheckGroup } from '../controls.jsx'
import { SECTORS, ORG_SIZES, REGIONS } from '../../data/formConfig.js'

export default function Step1Profile({ answers, update }) {
  return (
    <div className="card">
      <div className="card-head">
        <div className="eyebrow">Step 1 of 5</div>
        <h2>Organisation profile</h2>
        <p>Tell us who the organisation is and where it operates.</p>
      </div>

      <TextField
        label="Organisation name"
        hint="(optional — appears on the generated document)"
        value={answers.orgName}
        onChange={(v) => update('orgName', v)}
        placeholder="e.g. Acme AI Ltd"
      />

      <SelectField
        label="Primary sector"
        value={answers.sector}
        onChange={(v) => update('sector', v)}
        options={SECTORS}
        placeholder="Select a sector…"
      />

      <SelectField
        label="Organisation size"
        value={answers.orgSize}
        onChange={(v) => update('orgSize', v)}
        options={ORG_SIZES}
        placeholder="Select a size…"
      />

      <CheckGroup
        label="Regions of operation"
        hint="(select all that apply — drives applicable regulations)"
        value={answers.regions}
        onChange={(v) => update('regions', v)}
        options={REGIONS}
      />
    </div>
  )
}
