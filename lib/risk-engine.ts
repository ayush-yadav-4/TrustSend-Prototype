import {
  SCORING_POINTS,
  hasRiskyKeywords,
  hasOffPlatformContact,
  bandFromScore,
  actionFromBand,
  calculatePremium,
  applyScenarioAging,
  type RiskReason,
  type HeuristicInput,
  type HeuristicResult,
  type RiskBand,
  type RiskAction,
} from "./risk-rules"
import {
  findAllMatchesByIdentifier,
  parseReasons,
  type ScenarioData,
} from "./scenario-service"

// ============================================
// HEURISTIC SCORING ENGINE
// ============================================

export function runHeuristics(input: HeuristicInput): HeuristicResult {
  let score = 0
  const reasons: RiskReason[] = []

  const add = (code: string, label: string, points: number) => {
    if (points === 0) return
    score += points
    reasons.push({ code, label, points })
  }

  const note = (input.note || "").toLowerCase()
  const amount = input.amount ?? 0

  // 📌 1. Recipient Freshness & Verification
  if (input.account_age_days !== undefined) {
    if (input.account_age_days < 7) {
      add("RECIPIENT_AGE_LT_7", "Recipient account <7 days", SCORING_POINTS.RECIPIENT_AGE_LT_7)
    } else if (input.account_age_days < 30) {
      add("RECIPIENT_AGE_LT_30", "Recipient account 7–30 days", SCORING_POINTS.RECIPIENT_AGE_LT_30)
    }
  }

  if (input.recipient_verified === false) {
    add("RECIPIENT_UNVERIFIED", "Recipient unverified", SCORING_POINTS.RECIPIENT_UNVERIFIED)
  }

  if (input.prior_relationship === false) {
    add("NO_RELATIONSHIP", "No prior history with recipient", SCORING_POINTS.NO_RELATIONSHIP)
  }

  // 📌 2. Amount vs Historical Behavior
  if (input.actor_median_amount && amount > 0) {
    if (amount > input.actor_median_amount * 3) {
      add("AMOUNT_3X_MEDIAN", "Amount >3× user median", SCORING_POINTS.AMOUNT_3X_MEDIAN)
    } else if (amount > input.actor_median_amount * 2) {
      add("AMOUNT_2X_MEDIAN", "Amount >2× user median", SCORING_POINTS.AMOUNT_2X_MEDIAN)
    }
  }

  // 📌 5A. Cross-Field: Risky note + new recipient
  const hasRisky = hasRiskyKeywords(note)
  if (hasRisky && input.account_age_days !== undefined && input.account_age_days < 7) {
    add("RISKY_NOTE_NEW_RECIPIENT", "Risky note + new recipient", SCORING_POINTS.RISKY_NOTE_NEW_RECIPIENT)
  }

  // 📌 5B. Cross-Field: Unverified + fan_in spike
  if (input.recipient_verified === false && (input.fan_in_24h ?? 0) >= 10) {
    add("UNVERIFIED_FAN_IN_SPIKE", "Unverified + high inbound activity", SCORING_POINTS.UNVERIFIED_FAN_IN_SPIKE)
  }

  // 📌 5C. Cross-Field: Off-platform contact + high amount
  const hasOffPlatform = hasOffPlatformContact(note)
  if (hasOffPlatform && amount > 300) {
    add("OFF_PLATFORM_HIGH_AMOUNT", "Off-platform contact + high amount", SCORING_POINTS.OFF_PLATFORM_HIGH_AMOUNT)
  }

  // 📌 6. Device Trust Scoring
  const ipRep = (input.device_ip_reputation || "").toLowerCase()
  if (ipRep === "proxy" || ipRep === "hosting" || ipRep === "vpn" || ipRep === "datacenter" || ipRep === "tor") {
    add("DEVICE_IP_RISKY", "VPN/Proxy/Datacenter IP", SCORING_POINTS.DEVICE_IP_RISKY)
  }

  if (input.device_jailbroken === true) {
    add("DEVICE_JAILBROKEN", "Jailbroken/rooted device", SCORING_POINTS.DEVICE_JAILBROKEN)
  }

  if (input.device_new === true) {
    add("DEVICE_NEW", "New device for this user", SCORING_POINTS.DEVICE_NEW)
  }

  if (input.device_sim_swap === true) {
    add("DEVICE_SIM_SWAP", "Recent SIM swap detected", SCORING_POINTS.DEVICE_SIM_SWAP)
  }

  // 📌 8. Keywords in Note
  if (hasRisky) {
    add("NOTE_RISKY_KEYWORDS", "Risky keywords in note", SCORING_POINTS.NOTE_RISKY_KEYWORDS)
  }

  // 📌 9. Off-Platform Contact Detection
  if (hasOffPlatform) {
    add("OFF_PLATFORM_CONTACT", "Off-platform contact info in note", SCORING_POINTS.OFF_PLATFORM_CONTACT)
  }

  // 📌 7. Known Recipient Dampener
  if (input.prior_relationship === true) {
    const discount = SCORING_POINTS.PRIOR_RELATIONSHIP_DISCOUNT
    score = Math.max(0, score + discount) // discount is negative
    reasons.push({ code: "PRIOR_RELATIONSHIP_DISCOUNT", label: "Known recipient discount", points: discount })
  }

  // Baseline if no other factors triggered
  if (reasons.length === 0 || (reasons.length === 1 && reasons[0].code === "PRIOR_RELATIONSHIP_DISCOUNT")) {
    add("BASELINE_CHECK", "Baseline screening", SCORING_POINTS.BASELINE_CHECK)
  }

  return { score: Math.max(0, Math.min(100, score)), reasons }
}

// ============================================
// SCENARIO SELECTION
// ============================================

export function selectBestScenario(matches: ScenarioData[]): ScenarioData | null {
  if (!matches.length) return null

  const bandRank = { CRITICAL: 4, HIGH: 3, MEDIUM: 2, LOW: 1 } as const

  return matches
    .slice()
    .sort((a, b) => {
      // Primary: highest risk band
      const rankDiff = (bandRank[b.band] || 0) - (bandRank[a.band] || 0)
      if (rankDiff !== 0) return rankDiff

      // Secondary: most recent
      const timeA = new Date(a.created_at || 0).getTime()
      const timeB = new Date(b.created_at || 0).getTime()
      if (timeB !== timeA) return timeB - timeA

      // Tertiary: highest score
      return (b.score || 0) - (a.score || 0)
    })[0]
}

// ============================================
// BLENDING ENGINE
// ============================================

export interface BlendInput {
  scenario: ScenarioData
  userInput: HeuristicInput
  scenarioWeight?: number // default 0.7
}

export interface BlendResult {
  score: number
  band: RiskBand
  action: RiskAction
  reasons: RiskReason[]
  premium_percent: number | null
  premium_amount: number | null
}

export function blendScenario(input: BlendInput): BlendResult {
  const { scenario, userInput, scenarioWeight = 0.7 } = input

  // 📌 4. Apply scenario aging
  const agedScenarioScore = applyScenarioAging(scenario.score, scenario.created_at)

  // Build heuristic input from scenario + user overrides
  const heuristicInput: HeuristicInput = {
    note: userInput.note ?? scenario.note,
    amount: userInput.amount ?? scenario.amount,
    platform: userInput.platform ?? scenario.platform,
    txType: userInput.txType ?? scenario.transaction_type,
    account_age_days: scenario.account_age_days,
    recipient_verified: scenario.recipient_verified,
    prior_relationship: scenario.prior_relationship,
    actor_median_amount: scenario.actor_median_amount,
    fan_in_24h: scenario.fan_in_24h,
    device_ip_reputation: scenario.device_ip_reputation,
    device_jailbroken: scenario.device_jailbroken,
    device_new: scenario.device_new,
    device_sim_swap: scenario.device_sim_swap,
  }

  // Run heuristics
  const heuristic = runHeuristics(heuristicInput)

  // 📌 3. Platform mismatch penalty
  if (userInput.platform && scenario.platform && userInput.platform !== scenario.platform) {
    heuristic.score += SCORING_POINTS.PLATFORM_MISMATCH
    heuristic.reasons.push({
      code: "PLATFORM_MISMATCH",
      label: "Platform mismatch with known scenario",
      points: SCORING_POINTS.PLATFORM_MISMATCH,
    })
  }

  // Blend scores
  const w = Math.max(0, Math.min(1, scenarioWeight))
  const blendedScore = Math.round(w * agedScenarioScore + (1 - w) * heuristic.score)
  const clampedScore = Math.max(0, Math.min(100, blendedScore))

  const band = bandFromScore(clampedScore)
  const action = actionFromBand(band)

  // Merge reasons (scenario + heuristic, dedup by code)
  const scenarioReasons = parseReasons(scenario)
  const mergedMap = new Map<string, RiskReason>()

  for (const r of scenarioReasons) {
    mergedMap.set(r.code, { code: r.code, label: r.label, points: r.points ?? 0 })
  }
  for (const r of heuristic.reasons) {
    if (!mergedMap.has(r.code)) {
      mergedMap.set(r.code, r)
    }
  }

  // 📌 11. Premium calculation
  const { premium_percent, premium_amount } = calculatePremium(
    band,
    userInput.amount ?? scenario.amount,
    scenario.premium_percent,
    scenario.premium_amount
  )

  return {
    score: clampedScore,
    band,
    action,
    reasons: Array.from(mergedMap.values()),
    premium_percent,
    premium_amount,
  }
}

// ============================================
// MAIN EVALUATION FUNCTION
// ============================================

export interface EvaluateInput {
  recipientHandle?: string
  recipientEmail?: string
  recipientPhone?: string
  amount?: number
  note?: string
  platform?: string
  txType?: "friends" | "goods"
  userId?: string
  blendWithScenario?: boolean
}

export interface EvaluateResult {
  success: boolean
  source: "scenario" | "scenario_blended" | "heuristic"
  risk: {
    txId: string
    score: number
    band: RiskBand
    action: RiskAction
    premium_percent: number | null
    premium_amount: number | null
    reasons: RiskReason[]
    platform?: string
    amount?: number
    matchedScenarioId: string | null
    blended: boolean
  }
}

export function evaluateRisk(input: EvaluateInput): EvaluateResult {
  const txId = `tx_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

  // Try to find matching scenarios
  const identifier = input.recipientHandle || input.recipientEmail || input.recipientPhone
  const matches = identifier ? findAllMatchesByIdentifier(identifier) : []
  const scenario = selectBestScenario(matches)

  // If scenario found
  if (scenario) {
    // Check if we need blending (user input differs from scenario)
    const differs =
      (input.platform && input.platform !== scenario.platform) ||
      (typeof input.amount === "number" && input.amount !== scenario.amount) ||
      (input.note && input.note !== scenario.note) ||
      (input.txType && input.txType !== scenario.transaction_type)

    // 📌 Blending mode
    if (input.blendWithScenario || differs) {
      const blended = blendScenario({
        scenario,
        userInput: {
          note: input.note,
          amount: input.amount,
          platform: input.platform,
          txType: input.txType,
        },
      })

      return {
        success: true,
        source: "scenario_blended",
        risk: {
          txId,
          score: blended.score,
          band: blended.band,
          action: blended.action,
          premium_percent: blended.premium_percent,
          premium_amount: blended.premium_amount,
          reasons: blended.reasons,
          platform: input.platform || scenario.platform,
          amount: input.amount ?? scenario.amount,
          matchedScenarioId: scenario.scenario_id,
          blended: true,
        },
      }
    }

    // Pure scenario match (with aging applied)
    const agedScore = applyScenarioAging(scenario.score, scenario.created_at)
    const band = bandFromScore(agedScore)
    const action = actionFromBand(band)
    const reasons = parseReasons(scenario)

    const { premium_percent, premium_amount } = calculatePremium(
      band,
      input.amount ?? scenario.amount,
      scenario.premium_percent,
      scenario.premium_amount
    )

    return {
      success: true,
      source: "scenario",
      risk: {
        txId,
        score: agedScore,
        band,
        action,
        premium_percent,
        premium_amount,
        reasons,
        platform: input.platform || scenario.platform,
        amount: input.amount ?? scenario.amount,
        matchedScenarioId: scenario.scenario_id,
        blended: false,
      },
    }
  }

  // No scenario match → pure heuristic fallback
  const heuristicInput: HeuristicInput = {
    note: input.note,
    amount: input.amount,
    platform: input.platform,
    txType: input.txType,
  }

  const heuristic = runHeuristics(heuristicInput)
  const band = bandFromScore(heuristic.score)
  const action = actionFromBand(band)

  const { premium_percent, premium_amount } = calculatePremium(band, input.amount)

  return {
    success: true,
    source: "heuristic",
    risk: {
      txId,
      score: heuristic.score,
      band,
      action,
      premium_percent,
      premium_amount,
      reasons: heuristic.reasons,
      platform: input.platform,
      amount: input.amount,
      matchedScenarioId: null,
      blended: false,
    },
  }
}
