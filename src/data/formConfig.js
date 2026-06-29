// ---------------------------------------------------------------------------
// Static configuration that drives the questionnaire and the policy engine.
// Everything the wizard renders (options, regulations, risk dimensions) lives
// here so the assessment can be re-themed or extended without touching UI code.
// ---------------------------------------------------------------------------

// Step 1 — Organisation profile -------------------------------------------------

export const SECTORS = [
  { value: 'financial', label: 'Financial services' },
  { value: 'healthcare', label: 'Healthcare & life sciences' },
  { value: 'public', label: 'Public sector & government' },
  { value: 'retail', label: 'Retail & e-commerce' },
  { value: 'manufacturing', label: 'Manufacturing & industrial' },
  { value: 'technology', label: 'Technology & software' },
  { value: 'education', label: 'Education' },
  { value: 'energy', label: 'Energy & utilities' },
  { value: 'legal', label: 'Legal & professional services' },
  { value: 'other', label: 'Other' },
]

export const ORG_SIZES = [
  { value: 'startup', label: 'Startup (1–50)' },
  { value: 'sme', label: 'SME (51–250)' },
  { value: 'midmarket', label: 'Mid-market (251–1,000)' },
  { value: 'enterprise', label: 'Enterprise (1,000+)' },
]

export const REGIONS = [
  { value: 'eu', label: 'European Union', regs: ['gdpr', 'euaiact'] },
  { value: 'uk', label: 'United Kingdom', regs: ['ukgdpr', 'ukai'] },
  { value: 'us', label: 'United States', regs: ['ccpa', 'usai'] },
  { value: 'apac', label: 'Asia-Pacific', regs: ['pdpa', 'apacai'] },
  { value: 'mea', label: 'Middle East & Africa', regs: ['meaai'] },
  { value: 'latam', label: 'Latin America', regs: ['lgpd'] },
  { value: 'canada', label: 'Canada', regs: ['pipeda', 'aida'] },
]

// Step 2 — AI use cases ---------------------------------------------------------

export const USE_CASES = [
  { value: 'genai', label: 'Generative AI / LLM assistants' },
  { value: 'prediction', label: 'Predictive analytics & forecasting' },
  { value: 'automation', label: 'Decision automation / workflow' },
  { value: 'vision', label: 'Computer vision' },
  { value: 'nlp', label: 'Natural language processing' },
  { value: 'recommendation', label: 'Recommendation & personalisation' },
  { value: 'fraud', label: 'Fraud / anomaly detection' },
  { value: 'biometric', label: 'Biometric identification' },
]

export const DATA_TYPES = [
  { value: 'personal', label: 'Personal data (PII)' },
  { value: 'sensitive', label: 'Special-category / sensitive data' },
  { value: 'financial', label: 'Financial / payment data' },
  { value: 'health', label: 'Health data' },
  { value: 'biometric', label: 'Biometric data' },
  { value: 'proprietary', label: 'Proprietary / confidential business data' },
  { value: 'public', label: 'Public / non-sensitive data only' },
]

export const DECISION_IMPACT = [
  {
    value: 'low',
    label: 'Low — informational / advisory only',
    help: 'AI outputs assist humans but do not directly affect individuals.',
  },
  {
    value: 'medium',
    label: 'Medium — influences decisions with human review',
    help: 'A human always reviews before action is taken.',
  },
  {
    value: 'high',
    label: 'High — automated decisions affecting individuals',
    help: 'Decisions on credit, employment, access, or similar with limited human review.',
  },
]

// Step 3 — Legal & compliance ---------------------------------------------------

export const REGULATIONS = [
  { value: 'gdpr', label: 'EU GDPR' },
  { value: 'euaiact', label: 'EU AI Act' },
  { value: 'ukgdpr', label: 'UK GDPR / DPA 2018' },
  { value: 'ccpa', label: 'US CCPA / CPRA' },
  { value: 'hipaa', label: 'US HIPAA' },
  { value: 'pdpa', label: 'APAC PDPA (Singapore/Thailand)' },
  { value: 'lgpd', label: 'Brazil LGPD' },
  { value: 'pipeda', label: 'Canada PIPEDA' },
  { value: 'aida', label: 'Canada AIDA' },
  { value: 'iso42001', label: 'ISO/IEC 42001 (AI management)' },
  { value: 'nist', label: 'NIST AI Risk Management Framework' },
  { value: 'soc2', label: 'SOC 2' },
]

export const MATURITY_LEVELS = [
  { value: 'none', label: 'No formal policies yet' },
  { value: 'some', label: 'Some policies in place' },
  { value: 'established', label: 'Established governance programme' },
  { value: 'mature', label: 'Mature, audited governance' },
]

// Step 4 — IT & infrastructure --------------------------------------------------

export const DEPLOYMENT_ENVS = [
  { value: 'cloud', label: 'Public cloud (AWS / Azure / GCP)' },
  { value: 'private', label: 'Private cloud' },
  { value: 'onprem', label: 'On-premises' },
  { value: 'hybrid', label: 'Hybrid' },
  { value: 'edge', label: 'Edge / on-device' },
]

export const AI_VENDORS = [
  { value: 'anthropic', label: 'Anthropic (Claude)' },
  { value: 'openai', label: 'OpenAI' },
  { value: 'google', label: 'Google (Gemini / Vertex)' },
  { value: 'aws', label: 'AWS Bedrock' },
  { value: 'azure', label: 'Azure OpenAI' },
  { value: 'opensource', label: 'Open-source / self-hosted models' },
  { value: 'inhouse', label: 'In-house trained models' },
]

export const INTEGRATIONS = [
  { value: 'crm', label: 'CRM / customer systems' },
  { value: 'erp', label: 'ERP / finance systems' },
  { value: 'hr', label: 'HR / people systems' },
  { value: 'datawarehouse', label: 'Data warehouse / lake' },
  { value: 'customer', label: 'Customer-facing applications' },
  { value: 'none', label: 'Standalone — no integrations yet' },
]

// Step 5 — Risk priority sliders ------------------------------------------------
// Ten dimensions across three categories. Each maps to one or more policy
// modules that the framework engine activates / prioritises.

export const RISK_DIMENSIONS = [
  {
    key: 'dataPrivacy',
    label: 'Data privacy',
    category: 'Legal',
    help: 'Protection of personal and sensitive data used or produced by AI systems.',
    modules: ['dataPrivacy'],
  },
  {
    key: 'compliance',
    label: 'Regulatory compliance',
    category: 'Legal',
    help: 'Alignment with applicable AI, data, and sector-specific regulations.',
    modules: ['compliance'],
  },
  {
    key: 'ip',
    label: 'Intellectual property',
    category: 'Legal',
    help: 'Ownership and licensing of training data, models, and AI-generated output.',
    modules: ['ip'],
  },
  {
    key: 'liability',
    label: 'Liability & contracts',
    category: 'Legal',
    help: 'Allocation of legal responsibility for AI errors and harms.',
    modules: ['accountability'],
  },
  {
    key: 'cybersecurity',
    label: 'Cybersecurity',
    category: 'IT',
    help: 'Protection of AI systems against attack, misuse, and data breach.',
    modules: ['cybersecurity'],
  },
  {
    key: 'vendorRisk',
    label: 'Third-party / vendor risk',
    category: 'IT',
    help: 'Risks introduced by external AI providers and model supply chains.',
    modules: ['vendor'],
  },
  {
    key: 'continuity',
    label: 'Resilience & continuity',
    category: 'IT',
    help: 'Availability, fallback, and recovery for AI-dependent processes.',
    modules: ['continuity'],
  },
  {
    key: 'bias',
    label: 'Bias & fairness',
    category: 'Ethics',
    help: 'Avoidance of discriminatory or unfair outcomes across groups.',
    modules: ['fairness'],
  },
  {
    key: 'transparency',
    label: 'Transparency & explainability',
    category: 'Ethics',
    help: 'Ability to explain and document how AI reaches its outputs.',
    modules: ['transparency'],
  },
  {
    key: 'accountability',
    label: 'Accountability & oversight',
    category: 'Ethics',
    help: 'Clear human ownership and meaningful oversight of AI decisions.',
    modules: ['accountability'],
  },
]

// Maps a 1–10 slider value to a qualitative band used for colour + labels.
export function riskBand(value) {
  if (value <= 3) return { key: 'low', label: 'Low', color: 'var(--band-low)' }
  if (value <= 6) return { key: 'medium', label: 'Medium', color: 'var(--band-medium)' }
  if (value <= 8) return { key: 'high', label: 'High', color: 'var(--band-high)' }
  return { key: 'critical', label: 'Critical', color: 'var(--band-critical)' }
}

// Default starting position for every slider.
export const DEFAULT_RISK_VALUE = 5

// Convenience: build the initial risk state object.
export function defaultRiskState() {
  return RISK_DIMENSIONS.reduce((acc, d) => {
    acc[d.key] = DEFAULT_RISK_VALUE
    return acc
  }, {})
}
