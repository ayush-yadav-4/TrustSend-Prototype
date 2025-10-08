// Risk Engine Logic for TrustSend Demo

export interface UserProfile {
  id: string
  largestTypical: number
}

export interface Recipient {
  handle: string
  email: string
  phone: string
  accountAgeDays: number
  verified: boolean
}

export interface Transaction {
  amount: number
  type: "friends" | "goods"
  note: string
  isRepeatWithin24h: boolean
  platform: string
}

export interface EvalInput {
  user: UserProfile
  recipient: Recipient
  transaction: Transaction
}

export interface Reason {
  code: string
  label: string
  points: number
}

export interface Premium {
  base: number
  multiplier: number
  final: number
}

export interface Coverage {
  summary: string
  limit: number
  deductible: number
}

export interface EvalOutput {
  riskFactor: number
  band: "LOW" | "MEDIUM" | "HIGH"
  reasons: Reason[]
  premium: Premium
  coverage: Coverage
  txId: string
}

// Mock bad actor list
const mockBadActors = new Set(["@scammer123", "fraud@example.com", "+1-555-0199", "@suspicious", "badactor@test.com"])

// Risky keywords for note analysis
const riskyKeywords = [
  "deposit",
  "down payment",
  "tickets",
  "crypto",
  "gift card",
  "urgent",
  "wire",
  "refund",
  "escrow",
  "rent",
  "verification code",
  "sweepstakes",
  "raffle",
  "puppy",
  "shipping",
  "whatsapp",
  "telegram",
  "cashout",
]

function roundCurrency(amount: number): number {
  return Math.round(amount * 100) / 100
}

function generateTxId(): string {
  return `tx_${Math.random().toString(36).substr(2, 9)}`
}

export function evaluateRisk(input: EvalInput): EvalOutput {
  let points = 0
  const reasons: Reason[] = []

  const add = (p: number, code: string, label: string) => {
    if (p > 0) {
      points += p
      reasons.push({ code, label, points: p })
    }
  }

  // R1: Recipient Freshness & Verification (max +35)
  if (input.recipient.accountAgeDays < 7) {
    add(25, "AGE_LT_7", "Recipient account < 7 days old")
  } else if (input.recipient.accountAgeDays < 30) {
    add(15, "AGE_LT_30", "Recipient account 7-30 days old")
  }

  if (!input.recipient.verified) {
    add(10, "UNVERIFIED", "Recipient not verified")
  }

  // R2: Amount & Context vs. Declared Profile (max +30)
  if (input.transaction.amount > input.user.largestTypical) {
    add(15, "AMOUNT_ABOVE_PROFILE", "Amount exceeds typical payment")
  }

  const highFriends = input.transaction.type === "friends" && input.transaction.amount > 300
  const highGoods = input.transaction.type === "goods" && input.transaction.amount > 500

  if (highFriends || highGoods) {
    add(10, "AMOUNT_THRESHOLD", "High amount for transaction type")
  }

  if (input.transaction.type === "goods" && input.recipient.accountAgeDays < 30) {
    add(5, "NEW_GOODS", "Goods payment to new recipient")
  }

  // R3: Notes & Off-Platform Signals (max +25)
  const note = (input.transaction.note || "").toLowerCase()

  if (riskyKeywords.some((keyword) => note.includes(keyword))) {
    add(15, "KEYWORDS", "Risky keywords detected in note")
  }

  const hasContact = /https?:\/\/|@|\d{3}[- .]?\d{3}[- .]?\d{4}/.test(note)
  if (hasContact) {
    add(10, "OFFPLATFORM", "Contact info or URL in note")
  }

  // R4: Reputation & Repeat Pattern (max +20)
  if (
    mockBadActors.has(input.recipient.handle) ||
    mockBadActors.has(input.recipient.email) ||
    mockBadActors.has(input.recipient.phone)
  ) {
    add(20, "BADLIST", "Recipient on watchlist")
  }

  if (input.transaction.isRepeatWithin24h) {
    add(10, "REPEAT", "Repeat payment within 24 hours")
  }

  // Calculate final risk factor
  const riskFactor = Math.min(100, points)
  const band: "LOW" | "MEDIUM" | "HIGH" = riskFactor >= 60 ? "HIGH" : riskFactor >= 25 ? "MEDIUM" : "LOW"

  // Calculate premium
  const base = Math.max(0.25, Math.min(7, input.transaction.amount * 0.008))
  const mult = band === "HIGH" ? 2.0 : band === "MEDIUM" ? 1.5 : 1.0
  const final = roundCurrency(base * mult)

  return {
    riskFactor,
    band,
    reasons,
    premium: {
      base: roundCurrency(base),
      multiplier: mult,
      final,
    },
    coverage: {
      summary: "Covers authorized payments lost due to fraud/scam or nondelivery of goods/services.",
      limit: 1000,
      deductible: 0,
    },
    txId: generateTxId(),
  }
}
