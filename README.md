# AI Governance & Policy Assessment Tool

A web app that helps an AI company give its clients a structured way to **frame the
right corporate governance and legal policy for their AI use**. The client answers a
short questionnaire, sets risk priorities with sliders, and the tool generates a
tailored AI governance framework and a formatted, exportable policy document.

The generated risk profile is designed to be fed back into the AI solution the company
builds for the client.

---

## Features

- **5-step questionnaire**
  1. **Organisation profile** — name, sector, size, regions of operation
  2. **AI use cases** — planned deployments, data types, decision-impact level
  3. **Legal & compliance** — applicable regulations/frameworks, governance maturity
  4. **IT & infrastructure** — deployment environment, AI vendors, system integrations
  5. **Risk priorities** — 10 risk dimensions (Legal / IT / Ethics) on 1–10 sliders with
     live colour-coded bands (Low → Medium → High → Critical)

- **Adaptive framework preview** — the risk sliders and profile drive which policy
  modules are activated and how they are prioritised, shown with a risk-weighting bar
  chart and summary metrics. High-impact decisions and sensitive data automatically
  raise the priority of the relevant modules.

- **Generated policy document** — a formatted, client-ready deliverable with:
  - Cover page (classification, version, effective date, governing regions)
  - Executive summary, risk assessment profile, regulatory obligations by jurisdiction
  - Prioritised governance policy modules (with concrete controls)
  - RACI responsibilities matrix, 18-month implementation timeline, next steps, and
    document control

- **Export** — *Print / Save as PDF* (print stylesheet shows only the document),
  *Download HTML* (self-contained file), and *Copy AI prompt* (a structured prompt you
  can paste into any LLM to expand the document into long-form prose).

All data is static / client-side — there is no backend and no data leaves the browser.

---

## Tech stack

- [React 18](https://react.dev/) + [Vite 7](https://vite.dev/)
- Plain CSS (no UI framework) — single `src/styles.css`
- No charting dependency — the risk chart is lightweight CSS

---

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build into dist/
npm run preview  # preview the production build
```

Requires Node 18+ (developed on Node 22).

---

## Project structure

```
src/
  main.jsx                  # React entry point
  App.jsx                   # wizard state, navigation, view orchestration
  styles.css                # all styling + print rules
  data/
    formConfig.js           # questionnaire options + 10 risk dimensions + bands
    policyData.js           # policy modules, regulations, RACI, timeline
  lib/
    engine.js               # pure logic: module selection, scoring, doc assembly
    exportDoc.js            # standalone-HTML export + clipboard helpers
  components/
    controls.jsx            # reusable text/select/radio/checkbox controls
    RiskSlider.jsx          # colour-coded risk slider
    RiskBarChart.jsx        # CSS risk-weighting chart
    FrameworkPreview.jsx    # adaptive framework result
    PolicyDocument.jsx      # full formatted policy document
    steps/                  # the 5 questionnaire steps
```

### How the engine works

`src/lib/engine.js` is intentionally pure (no React) so the logic is easy to read and
adjust:

- Each **risk dimension** maps to one or more **policy modules** (`formConfig.js`).
- A module's weight is the max of its mapped slider values, nudged up by inherent-risk
  signals (high-impact decisions, sensitive data, multiple regulations/vendors).
- Modules scoring ≥ 4 become active and are sorted by weight for the framework and
  document.

To extend the tool, add options in `data/formConfig.js`, policy content in
`data/policyData.js`, and adjust scoring in `lib/engine.js` — the UI follows the data.

---

## Disclaimer

This tool produces **guidance, not legal advice**. Generated frameworks should be
reviewed by qualified legal and compliance professionals before adoption.
