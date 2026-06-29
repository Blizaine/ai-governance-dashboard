// ---------------------------------------------------------------------------
// Policy engine. Pure functions that turn the questionnaire answers + risk
// slider values into (a) a framework preview and (b) a full policy document.
// No React here — kept deterministic and testable.
// ---------------------------------------------------------------------------

import {
  RISK_DIMENSIONS,
  riskBand,
  SECTORS,
  ORG_SIZES,
  REGIONS,
  USE_CASES,
  DATA_TYPES,
  DECISION_IMPACT,
  REGULATIONS,
  MATURITY_LEVELS,
  DEPLOYMENT_ENVS,
  AI_VENDORS,
  INTEGRATIONS,
} from '../data/formConfig.js'
import {
  POLICY_MODULES,
  REGULATORY_OBLIGATIONS,
  RACI_ROLES,
  RACI_ACTIVITIES,
  TIMELINE_PHASES,
} from '../data/policyData.js'

// --- small lookup helpers ------------------------------------------------------

const labelOf = (list, value) => list.find((o) => o.value === value)?.label ?? value
const labelsOf = (list, values = []) => values.map((v) => labelOf(list, v))

export const lookups = {
  sector: (v) => labelOf(SECTORS, v),
  orgSize: (v) => labelOf(ORG_SIZES, v),
  regions: (vs) => labelsOf(REGIONS, vs),
  useCases: (vs) => labelsOf(USE_CASES, vs),
  dataTypes: (vs) => labelsOf(DATA_TYPES, vs),
  decisionImpact: (v) => labelOf(DECISION_IMPACT, v),
  regulations: (vs) => labelsOf(REGULATIONS, vs),
  maturity: (v) => labelOf(MATURITY_LEVELS, v),
  deployment: (vs) => labelsOf(DEPLOYMENT_ENVS, vs),
  vendors: (vs) => labelsOf(AI_VENDORS, vs),
  integrations: (vs) => labelsOf(INTEGRATIONS, vs),
}

// --- module scoring ------------------------------------------------------------

// A module's weight is the max of its mapped risk-slider values, then nudged up
// when the org profile implies elevated inherent risk (high-impact decisions,
// sensitive data, etc.). Result is clamped to 1–10.
function moduleWeight(module, answers) {
  const risk = answers.risk || {}
  const base = Math.max(1, ...module.riskKeys.map((k) => risk[k] ?? 1))
  let nudge = 0

  const handlesSensitive = (answers.dataTypes || []).some((d) =>
    ['personal', 'sensitive', 'financial', 'health', 'biometric'].includes(d),
  )
  const highImpact = answers.decisionImpact === 'high'

  if (module.id === 'dataPrivacy' && handlesSensitive) nudge += 2
  if (module.id === 'cybersecurity' && handlesSensitive) nudge += 1
  if (module.id === 'fairness' && highImpact) nudge += 2
  if (module.id === 'transparency' && highImpact) nudge += 2
  if (module.id === 'accountability' && highImpact) nudge += 1
  if (module.id === 'compliance' && (answers.regulations || []).length >= 3) nudge += 1
  if (module.id === 'vendor' && (answers.vendors || []).length >= 2) nudge += 1

  return Math.min(10, base + nudge)
}

// Build the prioritised list of active policy modules.
// A module is "active" if its weight is >= 4 (i.e. at least medium concern).
export function selectModules(answers) {
  return Object.values(POLICY_MODULES)
    .map((m) => {
      const weight = moduleWeight(m, answers)
      return { ...m, weight, band: riskBand(weight) }
    })
    .filter((m) => m.weight >= 4)
    .sort((a, b) => b.weight - a.weight)
}

// Risk dimensions in chart-ready form, sorted high→low.
export function riskChartData(answers) {
  const risk = answers.risk || {}
  return RISK_DIMENSIONS.map((d) => {
    const value = risk[d.key] ?? 1
    return { key: d.key, label: d.label, category: d.category, value, band: riskBand(value) }
  }).sort((a, b) => b.value - a.value)
}

// --- regulatory obligations ----------------------------------------------------

export function regulatoryObligations(answers) {
  const regions = answers.regions || []
  return regions.map((r) => REGULATORY_OBLIGATIONS[r]).filter(Boolean)
}

// --- top-line metrics for the preview header ----------------------------------

export function summaryMetrics(answers) {
  const modules = selectModules(answers)
  const chart = riskChartData(answers)
  const critical = chart.filter((d) => d.band.key === 'critical').length
  const high = chart.filter((d) => d.band.key === 'high').length
  const avg = chart.length
    ? Math.round((chart.reduce((s, d) => s + d.value, 0) / chart.length) * 10) / 10
    : 0
  return {
    activeModules: modules.length,
    regions: (answers.regions || []).length,
    criticalRisks: critical,
    highRisks: high,
    avgRisk: avg,
  }
}

// --- next steps (prioritised, profile-aware) ----------------------------------

export function nextSteps(answers) {
  const steps = [
    'Appoint a named AI Governance Lead and ratify the RACI responsibilities matrix.',
    'Complete the AI system inventory and assign a risk tier to each system.',
    'Adopt and circulate the core AI use policy to all staff.',
  ]
  const modules = selectModules(answers)
  const top = modules.slice(0, 3)
  top.forEach((m) => {
    steps.push(`Stand up the "${m.title}" controls (priority: ${m.band.label}).`)
  })
  if ((answers.dataTypes || []).some((d) => ['personal', 'sensitive', 'health'].includes(d))) {
    steps.push('Run a Data Protection Impact Assessment for personal-data use cases.')
  }
  if (answers.decisionImpact === 'high') {
    steps.push('Define human-oversight and contestation procedures for high-impact decisions.')
  }
  if ((answers.vendors || []).length > 0) {
    steps.push('Complete vendor due-diligence and confirm data-use terms with AI providers.')
  }
  steps.push('Schedule the first governance review and set the recurring audit cadence.')
  steps.push('Define training and awareness rollout for teams building or using AI.')
  return steps.slice(0, 10)
}

// --- full document assembly ----------------------------------------------------

export function buildPolicyDocument(answers, { date } = {}) {
  const modules = selectModules(answers)
  const chart = riskChartData(answers)
  const obligations = regulatoryObligations(answers)
  const metrics = summaryMetrics(answers)
  const regionLabels = lookups.regions(answers.regions)

  const orgName = answers.orgName?.trim() || 'Your Organisation'

  return {
    meta: {
      orgName,
      title: `AI Governance & Legal Policy Framework`,
      classification: 'Confidential',
      version: '1.0',
      effectiveDate: date || '',
      regions: regionLabels,
    },
    executiveSummary: buildExecutiveSummary(answers, metrics, modules),
    riskProfile: chart,
    obligations,
    modules,
    raci: { roles: RACI_ROLES, activities: RACI_ACTIVITIES },
    timeline: TIMELINE_PHASES,
    nextSteps: nextSteps(answers),
    metrics,
  }
}

function buildExecutiveSummary(answers, metrics, modules) {
  const sector = lookups.sector(answers.sector)
  const size = lookups.orgSize(answers.orgSize)
  const regions = lookups.regions(answers.regions)
  const impact = lookups.decisionImpact(answers.decisionImpact)
  const topModules = modules.slice(0, 3).map((m) => m.title)

  const sentences = []
  sentences.push(
    `This framework sets out the AI governance and legal policy posture for ${answers.orgName?.trim() || 'the organisation'}, a ${size || 'organisation'} operating in the ${sector || 'specified'} sector across ${regions.length || 'the selected'} region(s)${regions.length ? ` (${regions.join(', ')})` : ''}.`,
  )
  if (impact) {
    sentences.push(`AI decision impact has been assessed as: ${impact.split(' — ')[0]}.`)
  }
  sentences.push(
    `The assessment identified ${metrics.activeModules} priority policy area(s), with ${metrics.criticalRisks} risk dimension(s) rated critical and ${metrics.highRisks} rated high (average risk priority ${metrics.avgRisk}/10).`,
  )
  if (topModules.length) {
    sentences.push(`Immediate focus is recommended on: ${topModules.join(', ')}.`)
  }
  sentences.push(
    'The sections that follow translate these priorities into concrete policy modules, regulatory obligations, accountabilities, and a phased implementation plan.',
  )
  return sentences.join(' ')
}

// --- export helpers ------------------------------------------------------------

// Builds the structured prompt the original tool sent to Claude, so users can
// still generate a long-form narrative document in any LLM if they wish.
export function buildLLMPrompt(answers) {
  const chart = riskChartData(answers)
  const risks = chart.map((d) => `${d.label} ${d.value}`).join(', ')
  const lines = [
    'Please generate a comprehensive AI governance and legal policy document based on this assessment:',
    '',
    `Organisation: ${answers.orgName?.trim() || 'Unnamed'}`,
    `Sector: ${lookups.sector(answers.sector)}`,
    `Size: ${lookups.orgSize(answers.orgSize)}`,
    `Regions: ${lookups.regions(answers.regions).join(', ') || 'none'}`,
    `Use cases: ${lookups.useCases(answers.useCases).join(', ') || 'none'}`,
    `Data types: ${lookups.dataTypes(answers.dataTypes).join(', ') || 'none'}`,
    `Decision impact: ${lookups.decisionImpact(answers.decisionImpact)}`,
    `Applicable regulations: ${lookups.regulations(answers.regulations).join(', ') || 'none'}`,
    `Governance maturity: ${lookups.maturity(answers.maturity)}`,
    `Deployment: ${lookups.deployment(answers.deployment).join(', ') || 'none'}`,
    `AI vendors: ${lookups.vendors(answers.vendors).join(', ') || 'none'}`,
    `Integrations: ${lookups.integrations(answers.integrations).join(', ') || 'none'}`,
    `Risk priorities (1-10): ${risks}`,
    '',
    'Please produce a structured governance document with policy sections, a responsibilities matrix, an implementation timeline, and next steps.',
  ]
  return lines.join('\n')
}
