// Reusable form controls used across the questionnaire steps.

export function TextField({ label, hint, value, onChange, placeholder }) {
  return (
    <div className="field">
      <label className="field-label">
        {label}
        {hint && <span className="field-hint">{hint}</span>}
      </label>
      <input
        type="text"
        value={value || ''}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

export function SelectField({ label, hint, value, onChange, options, placeholder }) {
  return (
    <div className="field">
      <label className="field-label">
        {label}
        {hint && <span className="field-hint">{hint}</span>}
      </label>
      <select value={value || ''} onChange={(e) => onChange(e.target.value)}>
        <option value="" disabled>
          {placeholder || 'Select…'}
        </option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  )
}

// Single-select cards (radio behaviour).
export function RadioGroup({ label, hint, value, onChange, options }) {
  return (
    <div className="field">
      <div className="field-label">
        {label}
        {hint && <span className="field-hint">{hint}</span>}
      </div>
      <div className="option-grid">
        {options.map((o) => (
          <label
            key={o.value}
            className={`option${value === o.value ? ' selected' : ''}`}
          >
            <input
              type="radio"
              checked={value === o.value}
              onChange={() => onChange(o.value)}
            />
            <span className="option-text">
              <span>{o.label}</span>
              {o.help && <span className="option-help">{o.help}</span>}
            </span>
          </label>
        ))}
      </div>
    </div>
  )
}

// Multi-select cards (checkbox behaviour). `value` is an array.
export function CheckGroup({ label, hint, value = [], onChange, options }) {
  const toggle = (v) => {
    if (value.includes(v)) {
      onChange(value.filter((x) => x !== v))
    } else {
      onChange([...value, v])
    }
  }
  return (
    <div className="field">
      <div className="field-label">
        {label}
        {hint && <span className="field-hint">{hint}</span>}
      </div>
      <div className="option-grid">
        {options.map((o) => (
          <label
            key={o.value}
            className={`option${value.includes(o.value) ? ' selected' : ''}`}
          >
            <input
              type="checkbox"
              checked={value.includes(o.value)}
              onChange={() => toggle(o.value)}
            />
            <span className="option-text">
              <span>{o.label}</span>
              {o.help && <span className="option-help">{o.help}</span>}
            </span>
          </label>
        ))}
      </div>
    </div>
  )
}
