// ---------------------------------------------------------------------------
// Knowledge base for the policy engine: policy-module catalogue, regulatory
// obligations, RACI activities, implementation phases, and next steps.
// The engine (src/lib/) selects and prioritises from these based on answers.
// ---------------------------------------------------------------------------

// Policy modules. `riskKeys` ties a module to the risk-slider dimensions that
// drive its priority. `summary` and `controls` populate the generated document.
export const POLICY_MODULES = {
  dataPrivacy: {
    id: 'dataPrivacy',
    title: 'Data Privacy & Protection',
    riskKeys: ['dataPrivacy'],
    summary:
      'Governs how personal and sensitive data is collected, processed, stored, and retained across the AI lifecycle, and how data-subject rights are upheld.',
    controls: [
      'Maintain a data inventory and record of processing activities for all AI systems.',
      'Apply data minimisation: only data necessary for the stated purpose is used for training or inference.',
      'Conduct Data Protection Impact Assessments (DPIAs) for high-risk processing.',
      'Implement consent, retention, and erasure workflows aligned to applicable privacy law.',
      'Pseudonymise or anonymise training data where feasible.',
    ],
  },
  compliance: {
    id: 'compliance',
    title: 'Regulatory Compliance',
    riskKeys: ['compliance'],
    summary:
      'Ensures AI systems are classified, documented, and operated in line with applicable AI-specific and sector regulations.',
    controls: [
      'Maintain a register of applicable regulations mapped to each AI system.',
      'Classify AI systems by risk tier (e.g. EU AI Act risk categories) and apply tier-appropriate controls.',
      'Keep technical documentation and conformity evidence current and audit-ready.',
      'Assign a compliance owner and define a periodic regulatory-review cadence.',
    ],
  },
  ip: {
    id: 'ip',
    title: 'Intellectual Property & Licensing',
    riskKeys: ['ip'],
    summary:
      'Clarifies ownership and permitted use of training data, models, prompts, and AI-generated outputs.',
    controls: [
      'Verify licensing and provenance of all training and fine-tuning data.',
      'Define ownership of AI-generated outputs in customer and employee agreements.',
      'Screen generative outputs for third-party IP and confidential-information leakage.',
      'Record model and dataset lineage to support IP and audit claims.',
    ],
  },
  cybersecurity: {
    id: 'cybersecurity',
    title: 'AI Cybersecurity',
    riskKeys: ['cybersecurity'],
    summary:
      'Protects AI systems, data, and pipelines against attack, manipulation, and unauthorised access, including AI-specific threats.',
    controls: [
      'Apply least-privilege access controls and encryption in transit and at rest.',
      'Test for AI-specific threats: prompt injection, data poisoning, and model extraction.',
      'Secure API keys and model endpoints; monitor for anomalous usage.',
      'Maintain an incident-response plan covering AI-specific failure modes.',
      'Log inputs and outputs of high-impact systems for forensic review.',
    ],
  },
  vendor: {
    id: 'vendor',
    title: 'Third-Party & Vendor Risk',
    riskKeys: ['vendorRisk'],
    summary:
      'Manages risks introduced by external AI model providers, APIs, and the wider AI supply chain.',
    controls: [
      'Perform due diligence on AI vendors covering security, data use, and sub-processing.',
      'Confirm contractual terms on data retention, training use, and confidentiality.',
      'Track model versions and deprecation notices from providers.',
      'Define exit and portability plans to avoid critical vendor lock-in.',
    ],
  },
  continuity: {
    id: 'continuity',
    title: 'Resilience & Business Continuity',
    riskKeys: ['continuity'],
    summary:
      'Maintains availability of AI-dependent processes and provides fallbacks when AI systems degrade or fail.',
    controls: [
      'Identify business processes dependent on AI and define acceptable downtime.',
      'Provide manual or alternative fallbacks for critical AI-dependent workflows.',
      'Monitor model performance for drift and degradation over time.',
      'Test recovery procedures and maintain provider-redundancy where critical.',
    ],
  },
  fairness: {
    id: 'fairness',
    title: 'Algorithmic Fairness & Bias',
    riskKeys: ['bias'],
    summary:
      'Reduces the risk of discriminatory or unfair outcomes across demographic and protected groups.',
    controls: [
      'Assess training data for representativeness and historical bias.',
      'Define and measure fairness metrics appropriate to each use case.',
      'Test outcomes across protected groups before and after deployment.',
      'Establish a remediation process when disparate impact is detected.',
    ],
  },
  transparency: {
    id: 'transparency',
    title: 'Transparency & Explainability',
    riskKeys: ['transparency'],
    summary:
      'Ensures AI use is disclosed to affected parties and that outputs can be explained and documented.',
    controls: [
      'Disclose to users when they are interacting with or affected by an AI system.',
      'Maintain model cards / system documentation describing purpose and limitations.',
      'Provide meaningful explanations for high-impact automated decisions.',
      'Label AI-generated content where required by law or policy.',
    ],
  },
  accountability: {
    id: 'accountability',
    title: 'Accountability & Human Oversight',
    riskKeys: ['accountability', 'liability'],
    summary:
      'Establishes clear human ownership, oversight, and liability allocation for AI systems and their outcomes.',
    controls: [
      'Assign a named accountable owner for each deployed AI system.',
      'Define human-in-the-loop or human-on-the-loop controls for high-impact decisions.',
      'Provide an appeal / contestation route for individuals affected by AI decisions.',
      'Clarify liability allocation in customer and vendor contracts.',
    ],
  },
}

// Regulatory obligations keyed by region. Used to build the
// "Regulatory & Legal Obligations" section jurisdiction-by-jurisdiction.
export const REGULATORY_OBLIGATIONS = {
  eu: {
    jurisdiction: 'European Union',
    items: [
      {
        name: 'GDPR',
        note: 'Lawful basis, data-subject rights, DPIAs for high-risk processing, and Art. 22 safeguards for automated decisions.',
      },
      {
        name: 'EU AI Act',
        note: 'Risk-tier classification, conformity assessment for high-risk systems, transparency duties, and post-market monitoring.',
      },
    ],
  },
  uk: {
    jurisdiction: 'United Kingdom',
    items: [
      {
        name: 'UK GDPR / DPA 2018',
        note: 'Equivalent privacy obligations under the UK regime, with ICO guidance on AI and data protection.',
      },
      {
        name: 'Pro-innovation AI framework',
        note: 'Sector-regulator approach built on safety, transparency, fairness, accountability, and contestability principles.',
      },
    ],
  },
  us: {
    jurisdiction: 'United States',
    items: [
      {
        name: 'CCPA / CPRA',
        note: 'Consumer rights to access, delete, and opt out; obligations around automated decision-making (California).',
      },
      {
        name: 'Sector & state AI rules',
        note: 'Sector regulators (e.g. CFPB, FTC, EEOC) and emerging state AI laws govern fairness, disclosure, and consumer protection.',
      },
    ],
  },
  apac: {
    jurisdiction: 'Asia-Pacific',
    items: [
      {
        name: 'PDPA (Singapore / Thailand)',
        note: 'Consent, purpose limitation, and accountability obligations for personal data.',
      },
      {
        name: 'Model AI governance frameworks',
        note: 'Voluntary frameworks (e.g. Singapore Model AI Governance) emphasising explainability and human oversight.',
      },
    ],
  },
  mea: {
    jurisdiction: 'Middle East & Africa',
    items: [
      {
        name: 'National AI strategies',
        note: 'Emerging national AI and data-protection regimes (e.g. UAE, KSA, South Africa POPIA) with localisation and ethics expectations.',
      },
    ],
  },
  latam: {
    jurisdiction: 'Latin America',
    items: [
      {
        name: 'LGPD (Brazil)',
        note: 'Comprehensive data-protection law with rights to review automated decisions.',
      },
    ],
  },
  canada: {
    jurisdiction: 'Canada',
    items: [
      {
        name: 'PIPEDA',
        note: 'Consent and accountability obligations for personal information in commercial activity.',
      },
      {
        name: 'AIDA (proposed)',
        note: 'Forthcoming framework for high-impact AI systems emphasising risk mitigation and transparency.',
      },
    ],
  },
}

// RACI activities for the responsibilities matrix.
// Roles: Board, AI Governance Lead, Legal/Compliance, IT/Security, Data/ML, Business Owner
export const RACI_ROLES = [
  'Board / Exec',
  'Governance Lead',
  'Legal & Compliance',
  'IT & Security',
  'Data / ML',
  'Business Owner',
]

// Each activity gives the role index → R/A/C/I assignment.
export const RACI_ACTIVITIES = [
  { activity: 'Set AI governance strategy & risk appetite', raci: ['A', 'R', 'C', 'C', 'I', 'I'] },
  { activity: 'Maintain AI system inventory', raci: ['I', 'A', 'C', 'C', 'R', 'C'] },
  { activity: 'Classify AI systems by risk tier', raci: ['I', 'A', 'R', 'C', 'C', 'C'] },
  { activity: 'Approve new AI use cases', raci: ['C', 'A', 'R', 'C', 'I', 'R'] },
  { activity: 'Conduct DPIAs / risk assessments', raci: ['I', 'A', 'R', 'C', 'C', 'C'] },
  { activity: 'Manage data privacy & retention', raci: ['I', 'C', 'A', 'R', 'R', 'I'] },
  { activity: 'Secure AI systems & data', raci: ['I', 'C', 'I', 'A', 'R', 'I'] },
  { activity: 'Vendor due diligence & contracts', raci: ['I', 'C', 'A', 'R', 'I', 'C'] },
  { activity: 'Monitor bias & model performance', raci: ['I', 'A', 'C', 'C', 'R', 'C'] },
  { activity: 'Handle AI incidents & escalations', raci: ['I', 'A', 'C', 'R', 'C', 'C'] },
  { activity: 'Provide transparency & user disclosures', raci: ['I', 'A', 'C', 'I', 'C', 'R'] },
  { activity: 'Review & audit governance programme', raci: ['A', 'R', 'C', 'C', 'C', 'I'] },
]

// Implementation timeline phases (18 months across four phases).
export const TIMELINE_PHASES = [
  {
    phase: 'Phase 1 — Foundation',
    window: 'Months 0–3',
    owner: 'Governance Lead',
    priority: 'Critical',
    activities: [
      'Establish AI governance roles and the RACI matrix',
      'Build the AI system inventory and risk-tier classification',
      'Approve and publish core AI use policy',
    ],
  },
  {
    phase: 'Phase 2 — Controls',
    window: 'Months 3–6',
    owner: 'Legal & Compliance / IT & Security',
    priority: 'High',
    activities: [
      'Stand up DPIA and risk-assessment process',
      'Implement security controls and vendor due-diligence process',
      'Roll out priority policy modules from this assessment',
    ],
  },
  {
    phase: 'Phase 3 — Operationalise',
    window: 'Months 6–12',
    owner: 'Data / ML / Business Owners',
    priority: 'High',
    activities: [
      'Deploy bias, drift, and performance monitoring',
      'Embed transparency and user-disclosure mechanisms',
      'Train staff and integrate governance into delivery workflows',
    ],
  },
  {
    phase: 'Phase 4 — Assure',
    window: 'Months 12–18',
    owner: 'Governance Lead / Board',
    priority: 'Medium',
    activities: [
      'Run first internal governance audit',
      'Pursue certification readiness (e.g. ISO/IEC 42001)',
      'Review risk appetite and refresh the framework',
    ],
  },
]
