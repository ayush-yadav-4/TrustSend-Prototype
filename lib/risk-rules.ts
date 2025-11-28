// ============================================
// RISK RULES CONFIGURATION
// ============================================

// 📌 8. Expanded Keyword List
export const RISKY_KEYWORDS = [
  "deposit", "down payment", "tickets", "crypto", "gift card",
  "urgent", "wire", "refund", "escrow", "rent", "verification code",
  "sweepstakes", "raffle", "puppy", "shipping", "whatsapp", "telegram", "cashout",
  "btc", "eth", "nft", "paypal", "zelle", "venmo", "cashapp", "irs", "lottery"
]

// 📌 9. Off-Platform Detection Patterns
export const OFF_PLATFORM_PATTERNS = {
  email: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/,
  phone: /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}|\+?\d{7,15}/,
  url: /https?:\/\/[^\s]+|www\.[^\s]+|\.[a-z]{2,6}(\/[^\s]*)?/i,
  username: /@[a-zA-Z0-9_]{2,}/,
}

// 📌 10. Risk Band Thresholds
export const BAND_THRESHOLDS = {
  LOW: { min: 0, max: 24 },
  MEDIUM: { min: 25, max: 59 },
  HIGH: { min: 60, max: 99 },
  CRITICAL: { min: 100, max: Infinity },
}

// 📌 11. Premium Calculation Config
export const PREMIUM_CONFIG = {
  baseRate: 0.008,
  minPremium: 0.25,
  maxPremium: 7.00,
  multipliers: {
    LOW: 1.0,
    MEDIUM: 1.5,
    HIGH: 2.0,
    CRITICAL: 0, // blocked
  },
}

// 📌 4. Scenario Aging Config
export const SCENARIO_AGING = {
  oldThresholdDays: 180,
  oldMultiplier: 0.75,
  staleThresholdDays: 30,
  staleMultiplier: 0.90,
}

// ============================================
// SCORING POINT VALUES
// ============================================

export const SCORING_POINTS = {
  // 📌 1. Recipient Freshness & Verification
  RECIPIENT_AGE_LT_7: 25,
  RECIPIENT_AGE_LT_30: 15,
  RECIPIENT_UNVERIFIED: 10,
  NO_RELATIONSHIP: 5,

  // 📌 2. Amount vs Historical Behavior
  AMOUNT_2X_MEDIAN: 10,
  AMOUNT_3X_MEDIAN: 15,

  // 📌 3. Platform Mismatch (blending only)
  PLATFORM_MISMATCH: 10,

  // 📌 5. Cross-Field Correlations
  RISKY_NOTE_NEW_RECIPIENT: 5,
  UNVERIFIED_FAN_IN_SPIKE: 10,
  OFF_PLATFORM_HIGH_AMOUNT: 5,

  // 📌 6. Device Trust
  DEVICE_IP_RISKY: 12,
  DEVICE_JAILBROKEN: 8,
  DEVICE_NEW: 5,
  DEVICE_SIM_SWAP: 15,

  // 📌 7. Known Recipient Dampener
  PRIOR_RELATIONSHIP_DISCOUNT: -10,

  // 📌 8. Keywords
  NOTE_RISKY_KEYWORDS: 15,

  // 📌 9. Off-Platform Contact
  OFF_PLATFORM_CONTACT: 10,

  // Baseline
  BASELINE_CHECK: 5,
}

// ============================================
// TYPES
// ============================================

export interface RiskReason {
  code: string
  label: string
  points: number
}

export interface HeuristicInput {
  note?: string
  amount?: number
  platform?: string
  txType?: "friends" | "goods"
  // Scenario fields (for fallback/blending when available)
  account_age_days?: number
  recipient_verified?: boolean
  prior_relationship?: boolean
  actor_median_amount?: number
  fan_in_24h?: number
  device_ip_reputation?: string
  device_jailbroken?: boolean
  device_new?: boolean
  device_sim_swap?: boolean
}

export interface HeuristicResult {
  score: number
  reasons: RiskReason[]
}

export type RiskBand = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL"
export type RiskAction = "ALLOW" | "ALLOW_WITH_WARNING" | "REQUIRE_INSURANCE" | "BLOCK"

// ============================================
// HELPER FUNCTIONS
// ============================================

export function hasRiskyKeywords(note: string): boolean {
  const lower = note.toLowerCase()
  return RISKY_KEYWORDS.some(k => lower.includes(k.toLowerCase()))
}

export function hasOffPlatformContact(note: string): boolean {
  return (
    OFF_PLATFORM_PATTERNS.email.test(note) ||
    OFF_PLATFORM_PATTERNS.phone.test(note) ||
    OFF_PLATFORM_PATTERNS.url.test(note) ||
    OFF_PLATFORM_PATTERNS.username.test(note)
  )
}

export function bandFromScore(score: number): RiskBand {
  const clamped = Math.min(100, Math.max(0, score))
  if (clamped >= BAND_THRESHOLDS.CRITICAL.min) return "CRITICAL"
  if (clamped >= BAND_THRESHOLDS.HIGH.min) return "HIGH"
  if (clamped >= BAND_THRESHOLDS.MEDIUM.min) return "MEDIUM"
  return "LOW"
}

export function actionFromBand(band: RiskBand): RiskAction {
  switch (band) {
    case "CRITICAL": return "BLOCK"
    case "HIGH": return "REQUIRE_INSURANCE"
    case "MEDIUM": return "ALLOW_WITH_WARNING"
    default: return "ALLOW"
  }
}

export function calculatePremium(
  band: RiskBand,
  amount: number | undefined,
  scenarioPremiumPercent?: number | null,
  scenarioPremiumAmount?: number | null
): { premium_percent: number | null; premium_amount: number | null } {
  // Prefer scenario premium if available
  if (scenarioPremiumPercent != null && scenarioPremiumAmount != null) {
    return { premium_percent: scenarioPremiumPercent, premium_amount: scenarioPremiumAmount }
  }

  // CRITICAL = blocked, no premium
  if (band === "CRITICAL" || !amount || amount <= 0) {
    return { premium_percent: null, premium_amount: null }
  }

  const base = Math.max(PREMIUM_CONFIG.minPremium, Math.min(PREMIUM_CONFIG.maxPremium, amount * PREMIUM_CONFIG.baseRate))
  const multiplier = PREMIUM_CONFIG.multipliers[band]
  const premium_amount = Math.ceil(base * multiplier * 100) / 100 // round up to 2 decimals
  const premium_percent = premium_amount / amount

  return { premium_percent, premium_amount }
}

export function getScenarioAgeDays(createdAt: string | undefined): number {
  if (!createdAt) return 0
  const created = new Date(createdAt)
  const now = new Date()
  const diffMs = now.getTime() - created.getTime()
  return Math.floor(diffMs / (1000 * 60 * 60 * 24))
}

export function applyScenarioAging(score: number, createdAt: string | undefined): number {
  const ageDays = getScenarioAgeDays(createdAt)
  if (ageDays > SCENARIO_AGING.oldThresholdDays) {
    return Math.round(score * SCENARIO_AGING.oldMultiplier)
  }
  if (ageDays > SCENARIO_AGING.staleThresholdDays) {
    return Math.round(score * SCENARIO_AGING.staleMultiplier)
  }
  return score
}