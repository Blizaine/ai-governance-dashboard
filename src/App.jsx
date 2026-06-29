import { useMemo, useRef, useState } from 'react'
import { defaultRiskState } from './data/formConfig.js'
import { buildPolicyDocument, buildLLMPrompt } from './lib/engine.js'
import { downloadDocumentHtml, copyToClipboard } from './lib/exportDoc.js'

import Step1Profile from './components/steps/Step1Profile.jsx'
import Step2UseCases from './components/steps/Step2UseCases.jsx'
import Step3Legal from './components/steps/Step3Legal.jsx'
import Step4Infrastructure from './components/steps/Step4Infrastructure.jsx'
import Step5Risk from './components/steps/Step5Risk.jsx'
import FrameworkPreview from './components/FrameworkPreview.jsx'
import PolicyDocument from './components/PolicyDocument.jsx'

const STEP_LABELS = [
  'Organisation',
  'AI use cases',
  'Legal & compliance',
  'IT & infrastructure',
  'Risk priorities',
]

// Views beyond the 5 form steps.
const VIEW_PREVIEW = 5
const VIEW_DOCUMENT = 6

const initialAnswers = {
  orgName: '',
  sector: '',
  orgSize: '',
  regions: [],
  useCases: [],
  dataTypes: [],
  decisionImpact: '',
  regulations: [],
  maturity: '',
  deployment: [],
  vendors: [],
  integrations: [],
  risk: defaultRiskState(),
}

function formatDate(d) {
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function App() {
  const [view, setView] = useState(0)
  const [answers, setAnswers] = useState(initialAnswers)
  const [toast, setToast] = useState('')
  const docRef = useRef(null)

  const update = (key, value) => setAnswers((a) => ({ ...a, [key]: value }))
  const updateRisk = (key, value) =>
    setAnswers((a) => ({ ...a, risk: { ...a.risk, [key]: value } }))

  const showToast = (msg) => {
    setToast(msg)
    window.clearTimeout(showToast._t)
    showToast._t = window.setTimeout(() => setToast(''), 2400)
  }

  // The document model is rebuilt whenever answers change.
  const doc = useMemo(
    () => buildPolicyDocument(answers, { date: formatDate(new Date()) }),
    [answers],
  )

  const goTo = (v) => {
    setView(v)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const formStep = (props) => {
    switch (view) {
      case 0:
        return <Step1Profile {...props} />
      case 1:
        return <Step2UseCases {...props} />
      case 2:
        return <Step3Legal {...props} />
      case 3:
        return <Step4Infrastructure {...props} />
      case 4:
        return <Step5Risk {...props} updateRisk={updateRisk} />
      default:
        return null
    }
  }

  const handleDownload = () =>
    downloadDocumentHtml(docRef.current, 'ai-governance-policy.html')

  const handleCopyPrompt = async () => {
    const ok = await copyToClipboard(buildLLMPrompt(answers))
    showToast(ok ? 'AI prompt copied to clipboard' : 'Copy failed — select manually')
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header-inner">
          <div className="app-logo">AI</div>
          <div>
            <h1>AI Governance &amp; Policy Assessment</h1>
            <p>Frame the right corporate governance and legal policy for AI</p>
          </div>
        </div>
      </header>

      <main className="app-main">
        {/* Stepper (hidden on the document view via print rules too) */}
        {view !== VIEW_DOCUMENT && (
          <div className="stepper">
            {STEP_LABELS.map((label, i) => {
              const state =
                view === i ? 'active' : view > i || view >= VIEW_PREVIEW ? 'done' : ''
              return (
                <div
                  key={label}
                  className={`step-pill ${state}`}
                  onClick={() => i <= view && goTo(i)}
                  style={{ cursor: i <= view ? 'pointer' : 'default' }}
                >
                  <span className="step-num">{view > i || view >= VIEW_PREVIEW ? '✓' : i + 1}</span>
                  {label}
                </div>
              )
            })}
          </div>
        )}

        {/* Form steps */}
        {view < VIEW_PREVIEW && (
          <>
            {formStep({ answers, update })}
            <div className="wizard-nav">
              <button
                className="btn btn-ghost"
                disabled={view === 0}
                onClick={() => goTo(view - 1)}
              >
                ← Back
              </button>
              {view < 4 ? (
                <button className="btn btn-primary" onClick={() => goTo(view + 1)}>
                  Next →
                </button>
              ) : (
                <button className="btn btn-primary" onClick={() => goTo(VIEW_PREVIEW)}>
                  Review framework →
                </button>
              )}
            </div>
          </>
        )}

        {/* Framework preview */}
        {view === VIEW_PREVIEW && (
          <>
            <FrameworkPreview answers={answers} />
            <div className="wizard-nav">
              <button className="btn btn-ghost" onClick={() => goTo(4)}>
                ← Adjust answers
              </button>
              <button
                className="btn btn-primary btn-lg"
                onClick={() => goTo(VIEW_DOCUMENT)}
              >
                Generate policy document →
              </button>
            </div>
          </>
        )}

        {/* Generated document */}
        {view === VIEW_DOCUMENT && (
          <>
            <div className="doc-toolbar no-print">
              <button className="btn btn-ghost" onClick={() => goTo(VIEW_PREVIEW)}>
                ← Back
              </button>
              <span className="spacer" />
              <button className="btn btn-ghost" onClick={handleCopyPrompt}>
                Copy AI prompt
              </button>
              <button className="btn btn-ghost" onClick={handleDownload}>
                Download HTML
              </button>
              <button className="btn btn-primary" onClick={() => window.print()}>
                Print / Save as PDF
              </button>
            </div>
            <div className="banner success no-print">
              <span>
                Your tailored policy document is ready. Use <strong>Print / Save as PDF</strong>{' '}
                for a client deliverable, <strong>Download HTML</strong> for a portable file, or{' '}
                <strong>Copy AI prompt</strong> to expand it into long-form prose in any LLM.
              </span>
            </div>
            <PolicyDocument ref={docRef} doc={doc} answers={answers} />
          </>
        )}
      </main>

      <footer className="app-footer">
        AI Governance &amp; Policy Assessment Tool · Sample data · For guidance only — not
        legal advice.
      </footer>

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}
