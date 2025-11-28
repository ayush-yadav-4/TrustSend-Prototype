# Sample Test Cases - TrustSend Demo

This document provides sample inputs and expected outputs for testing the demo functionality.

## Test Case Format

Each test case includes:
- **Login Credentials**: Username and password for authentication (optional for demo)
- **Input**: Recipient identifier (handle, email, or phone)
- **Expected Output**: Risk score, band, risk factors, transaction details, and premium

**Note**: Login is optional for the demo flow. You can test the demo without logging in, but logging in with the provided credentials allows you to access the full profile features.

## 🔑 Quick Login Reference

| Test Case | Username | Password | Use Case |
|-----------|----------|----------|----------|
| 1 | user_001 | pass_001 | High Risk (Watchlist) |
| 2 | user_002 | pass_002 | Maximum Risk (100 score) |
| 3 | user_005 | pass_005 | Romance Scam Pattern |
| 4 | user_003 | pass_003 | Medium Risk (VPN) |
| 5 | user_004 | pass_004 | High Risk (Multiple flags) |
| 6 | user_007 | pass_007 | High Risk (60 score) |
| 7 | user_027 | pass_027 | Medium Risk (35 score) |
| 8 | user_028 | pass_028 | High Risk (60 score, low amount) |
| 9 | user_058 | pass_058 | Low Risk (15 score) |
| 10 | user_059 | pass_059 | High Risk (85 score) |

**General Pattern**: For any user from `user_001` to `user_150`, the password follows the pattern `pass_001` to `pass_150` (e.g., `user_050` → `pass_050`).

---

## 🔴 HIGH RISK Test Cases

### Test Case 1: Watchlist Recipient (CRITICAL → HIGH)

**Login Credentials:**
```
Username: user_001
Password: pass_001
```

**Input Options:**
```
Recipient Handle: ethan0
OR
Recipient Email: peyton0@example.com
OR
Recipient Phone: +15551000
```

**Expected Output:**
- **Risk Score**: 85 / 100
- **Risk Band**: HIGH (CRITICAL mapped to HIGH)
- **Color**: Red background/amber border
- **Transaction Details**:
  - Amount: $800.00
  - Platform: CashApp
  - Type: Friends & Family
  - Note: "IRS fee to release"
- **Risk Factors** (5 total):
  1. Recipient account 7–30 days (15 points)
  2. Recipient on internal watchlist (30 points) ⚠️
  3. Amount >10× user median (20 points)
  4. Unusual send time (5 points)
  5. Risky keywords in note (15 points)
- **Premium**: 
  - Percentage: ~6.4% (calculated: $800 × 0.008 × 2.0 = $12.80)
  - Display: "Fee: $12.80"
- **Recommendation**: Strongly recommend protection

---

### Test Case 2: Maximum Risk - Multiple Red Flags (CRITICAL → HIGH)

**Login Credentials:**
```
Username: user_002
Password: pass_002
```

**Input Options:**
```
Recipient Handle: sam1
OR
Recipient Email: isabella1@example.com
OR
Recipient Phone: +15551001
```

**Expected Output:**
- **Risk Score**: 100 / 100
- **Risk Band**: HIGH (CRITICAL mapped to HIGH)
- **Color**: Red background/red border
- **Transaction Details**:
  - Amount: $600.00
  - Platform: Zelle
  - Type: Goods & Services
  - Note: "puppy deposit"
- **Risk Factors** (10 total):
  1. Recipient account <7 days (25 points) ⚠️
  2. Recipient unverified (10 points)
  3. >=10 unique senders in 24h (25 points) ⚠️
  4. Recipient rapidly forwarding funds (10 points)
  5. Amount >10× user median (20 points)
  6. Jailbroken/rooted device (10 points)
  7. Risky keywords in note (15 points)
  8. Goods/services to a new recipient (5 points)
  9. No prior history with recipient (5 points)
  10. Overpayment & refund pattern (15 points)
- **Premium**: 
  - Percentage: ~5.3% (calculated: $600 × 0.008 × 2.0 = $9.60)
  - Display: "Fee: $9.60"
- **Recommendation**: Maximum risk - strongly recommend protection

---

### Test Case 3: Romance Scam Pattern (CRITICAL → HIGH)

**Login Credentials:**
```
Username: user_005
Password: pass_005
```

**Input Options:**
```
Recipient Handle: casey4
OR
Recipient Email: kyle4@example.com
OR
Recipient Phone: +15551004
```

**Expected Output:**
- **Risk Score**: 100 / 100
- **Risk Band**: HIGH (CRITICAL mapped to HIGH)
- **Color**: Red background/red border
- **Transaction Details**:
  - Amount: $2,000.00
  - Platform: PayPal
  - Type: Goods & Services
  - Note: "sweepstakes winner claim"
- **Risk Factors** (11 total):
  1. Recipient account <7 days (25 points)
  2. Recipient unverified (10 points)
  3. Recipient on internal watchlist (30 points) ⚠️
  4. >=10 unique senders in 24h (25 points)
  5. Recipient rapidly forwarding funds (10 points)
  6. Prior disputes or chargebacks (20 points) ⚠️
  7. Amount >10× user median (20 points)
  8. Risky keywords in note (15 points)
  9. Goods/services to a new recipient (5 points)
  10. No prior history with recipient (5 points)
  11. Romance-scam-like pattern (20 points) ⚠️
- **Premium**: 
  - Percentage: ~6.4% (calculated: $2000 × 0.008 × 2.0 = $32.00)
  - Display: "Fee: $32.00"
- **Recommendation**: Maximum risk - strongly recommend protection

---

## 🟡 MEDIUM RISK Test Cases

### Test Case 4: Medium Risk with VPN (MEDIUM)

**Login Credentials:**
```
Username: user_003
Password: pass_003
```

**Input Options:**
```
Recipient Handle: blake2
OR
Recipient Email: drew2@example.com
OR
Recipient Phone: +15551002
```

**Expected Output:**
- **Risk Score**: 50 / 100
- **Risk Band**: MEDIUM
- **Color**: Amber background/amber border
- **Transaction Details**:
  - Amount: $15.00
  - Platform: Other
  - Type: Goods & Services
  - Note: "gift card buy"
- **Risk Factors** (5 total):
  1. Recipient unverified (10 points)
  2. Unusual send time (5 points)
  3. VPN/Tor/Datacenter IP (10 points)
  4. Device far from user's usual region (10 points)
  5. Risky keywords in note (15 points)
- **Premium**: 
  - Percentage: 6.0% (from database: premium_percent: 0.06)
  - Amount: $0.90 (from database: premium_amount: 0.9)
  - Display: "Fee: $0.90"
- **Recommendation**: Consider protection for peace of mind

---

### Test Case 5: Medium-High Risk (MEDIUM)

**Login Credentials:**
```
Username: user_018
Password: pass_018
(Or use any user_001 to user_150 with corresponding pass_XXX)
```

**Input Options:**
```
Recipient Handle: (Check scenario with score ~60-75)
```

**Expected Output:**
- **Risk Score**: 60-75 / 100
- **Risk Band**: MEDIUM (scores 25-59)
- **Color**: Amber background/amber border
- **Premium**: 
  - Percentage: ~4.5% (calculated: amount × 0.008 × 1.5)
- **Recommendation**: Consider protection

---

## 🟢 LOW RISK Test Cases

### Test Case 6: Low Risk Transaction (LOW)

**Login Credentials:**
```
Username: user_058
Password: pass_058
```

**Input Options:**
```
Recipient Handle: (Check scenarios with LOW band)
```

**Expected Output:**
- **Risk Score**: 0-24 / 100
- **Risk Band**: LOW
- **Color**: Green background/green border
- **Premium**: 
  - Percentage: ~0.8% (calculated: amount × 0.008 × 1.0)
- **Recommendation**: Low risk, protection optional

---

## 📋 Complete Test Flow Examples

### Example 1: High Risk Flow

**Step 0: Login (Optional)**
- Navigate to: `/auth/signin`
- Username: `user_001`
- Password: `pass_001`
- Click: "Sign In"

**Step 1: Start Demo**
- Navigate to: `/demo/start`
- Click: "Start Demo"

**Step 2: Enter Recipient**
- Input: `ethan0`
- Click: "Next"

**Step 3: Analyzing (Automatic)**
- Shows progress: "Checking account age and history..."
- Shows progress: "Analyzing past transactions..."
- Shows progress: "Verifying recipient identity..."
- Shows progress: "Scanning note content for risk indicators..."
- Shows progress: "Checking watchlists and sanctions..."
- Shows progress: "Evaluating device and location signals..."
- Shows progress: "Calculating final risk score..."
- Auto-transitions after ~3 seconds

**Step 4: Risk Assessment**
- **Display**: Large red circle with "85"
- **Text**: "85 / 100" in red
- **Band Label**: "High Risk"
- **Risk Factors**: 5 chips showing:
  - "Recipient account 7–30 days (+15)"
  - "Recipient on internal watchlist (+30)"
  - "Amount >10× user median (+20)"
  - "Unusual send time (+5)"
  - "Risky keywords in note (+15)"
- **Premium Display**: 
  - Large "6.4%" in primary color
  - "Fee: $12.80"
- **Buttons**: 
  - "Protect & Send" (primary)
  - "No Protection" (outline)

**Step 5a: If "Protect & Send" clicked**
- Navigate to: `/demo/terms`
- Shows: Coverage summary
- Shows: Collapsible full legal text
- Checkbox: "I agree"
- Button: "Accept" (disabled until checked)
- After accept: Navigate to `/demo/review`

**Step 5b: If "No Protection" clicked**
- Shows: Alert dialog
- Title: "You declined protection"
- Message: "If this is a scam, you won't be reimbursed. Are you sure you want to proceed without protection?"
- Buttons: "Go Back" | "Continue Without Protection"
- If confirmed: Navigate to `/demo/review`

**Step 6: Review & Send**
- **Recap Card**:
  - Recipient: ethan0
  - Amount: $800.00
  - Protection Fee: $12.80 (if opted in)
  - Total to send: $812.80 (if protected) or $800.00 (if not)
- Button: "Send Payment"
- After click: Process payment

**Step 7: Confirmation**
- **Header**: "Payment Sent ✅"
- **Badge**: 
  - "Insured by TrustSend" (if protected) - Blue badge
  - "No protection chosen" (if opted out) - Gray badge
- **Details**:
  - Recipient: ethan0
  - Amount: $800.00
  - Transaction ID: (generated)
  - Risk Level: HIGH (85/100)
- **Buttons**: 
  - "Run Another Demo"
  - "View Risk Report"

---

### Example 2: Medium Risk Flow

**Step 0: Login (Optional)**
- Navigate to: `/auth/signin`
- Username: `user_003`
- Password: `pass_003`
- Click: "Sign In"

**Step 1-2: Same as above**

**Step 3: Enter Recipient**
- Input: `blake2`
- Click: "Next"

**Step 4: Risk Assessment**
- **Display**: Large amber circle with "50"
- **Text**: "50 / 100" in amber
- **Band Label**: "Medium Risk"
- **Risk Factors**: 5 chips
- **Premium Display**: 
  - "6.0%" (from database)
  - "Fee: $0.90"
- **Buttons**: Same as above

**Step 5-7: Same flow as Example 1**

---

## 🔐 Authentication Test Cases

### Test Case A: Valid Demo User

**Input:**
```
Username: user_001
Password: pass_001
```

**Expected Output:**
- ✅ Success: Redirected to `/profile`
- ✅ Session created
- ✅ User authenticated

---

### Test Case B: Invalid Password

**Input:**
```
Username: user_001
Password: wrong_password
```

**Expected Output:**
- ❌ Error: "Invalid email or password"
- ❌ Toast notification shown
- ❌ No session created

---

### Test Case C: Non-existent User

**Input:**
```
Username: user_999
Password: pass_999
```

**Expected Output:**
- ❌ Error: "Invalid email or password"
- ❌ No session created

---

## 📊 Summary Table

| Test Case | Username | Password | Recipient Handle | Email | Phone | Score | Band | Premium % | Premium $ | Risk Factors | Amount | Platform |
|-----------|----------|----------|------------------|-------|-------|-------|------|-----------|-----------|--------------|--------|----------|
| 1 | user_001 | pass_001 | ethan0 | peyton0@example.com | +15551000 | 85 | HIGH | ~6.4% | $12.80 | 5 | $800 | CashApp |
| 2 | user_002 | pass_002 | sam1 | isabella1@example.com | +15551001 | 100 | HIGH | ~5.3% | $9.60 | 10 | $600 | Zelle |
| 3 | user_005 | pass_005 | casey4 | kyle4@example.com | +15551004 | 100 | HIGH | ~6.4% | $32.00 | 11 | $2,000 | PayPal |
| 4 | user_003 | pass_003 | blake2 | drew2@example.com | +15551002 | 50 | MEDIUM | 6.0% | $0.90 | 5 | $15 | Other |
| 5 | user_004 | pass_004 | jamie3 | noah3@example.com | +15551003 | 100 | HIGH | ~6.4% | $76.80 | 9 | $1,200 | CashApp |
| 6 | user_007 | pass_007 | quinn6 | jamie6@example.com | +15551006 | 60 | HIGH | 8.0% | $7.00 | 6 | $2,000 | CashApp |
| 7 | user_027 | pass_027 | (varies) | (varies) | (varies) | 35 | MEDIUM | 6.0% | $7.00 | 2 | $117 | (varies) |
| 8 | user_028 | pass_028 | aaron27 | kyle27@example.com | +15551027 | 60 | HIGH | 8.0% | $2.00 | 6 | $25 | CashApp |
| 9 | user_058 | pass_058 | (varies) | (varies) | (varies) | 15 | LOW | 4.0% | $1.00 | 1 | $25 | (varies) |
| 10 | user_059 | pass_059 | blake58 | peyton58@example.com | +15551058 | 85 | HIGH | ~6.4% | $16.00 | 6 | $250 | Other |

---

## 🎯 Quick Test Checklist

- [ ] Test with recipient handle: `ethan0`
- [ ] Test with recipient email: `peyton0@example.com`
- [ ] Test with recipient phone: `+15551000`
- [ ] Test high risk scenario (score 85-100)
- [ ] Test medium risk scenario (score 25-59)
- [ ] Test low risk scenario (score 0-24)
- [ ] Test "Protect & Send" flow
- [ ] Test "No Protection" flow with opt-out confirmation
- [ ] Test Terms & Conditions acceptance
- [ ] Verify premium calculation matches database or fallback
- [ ] Verify risk factors display correctly
- [ ] Verify confirmation badge shows correct status

---

## 💡 Tips for Testing

1. **Use Different Identifiers**: Test with handle, email, and phone for the same scenario
2. **Check Premium Calculation**: 
   - If `premium_percent` and `premium_amount` exist in database, use those
   - Otherwise, calculate: `amount × 0.008 × multiplier` (1.0 for LOW, 1.5 for MEDIUM, 2.0 for HIGH)
3. **Verify Risk Band Mapping**: 
   - CRITICAL → HIGH
   - HIGH → HIGH
   - MEDIUM → MEDIUM
   - LOW → LOW
4. **Check Session Storage**: Use browser DevTools to verify data is stored correctly
5. **Test Edge Cases**: 
   - Non-existent recipient (should use random scenario)
   - Null premium fields (should calculate)
   - Empty reasons_json (should handle gracefully)

---

## 🔍 Expected API Responses

### GET /api/demo/scenario?identifier=ethan0

```json
{
  "scenario_id": "scenario_1",
  "recipient_handle": "ethan0",
  "recipient_email": "peyton0@example.com",
  "recipient_phone": "+15551000",
  "score": 85,
  "band": "CRITICAL",
  "amount": 800,
  "platform": "CashApp",
  "transaction_type": "friends",
  "note": "IRS fee to release",
  "reasons_json": "[{...}]",
  "premium_percent": null,
  "premium_amount": null
}
```

### POST /api/risk/evaluate

**Request:**
```json
{
  "useScenario": true,
  "recipientHandle": "ethan0",
  "amount": 800,
  "note": "IRS fee to release"
}
```

**Response:**
```json
{
  "riskFactor": 85,
  "band": "HIGH",
  "reasons": [
    {"code": "RECIPIENT_AGE_LT_30", "label": "Recipient account 7–30 days", "points": 15},
    {"code": "WATCHLIST", "label": "Recipient on internal watchlist", "points": 30},
    {"code": "AMOUNT_OUTLIER", "label": "Amount >10× user median", "points": 20},
    {"code": "ODD_HOURS", "label": "Unusual send time", "points": 5},
    {"code": "NOTE_RISKY_KEYWORDS", "label": "Risky keywords in note", "points": 15}
  ],
  "premium": {
    "base": 6.4,
    "multiplier": 2.0,
    "final": 12.8
  },
  "coverage": {
    "summary": "Covers authorized payments lost due to fraud/scam or nondelivery of goods/services.",
    "limit": 1000,
    "deductible": 0
  },
  "txId": "tx_abc123xyz",
  "scenario": {
    "id": "scenario_1",
    "platform": "CashApp",
    "transactionType": "friends"
  }
}
```

---

## 📝 Notes

- All risk scores come directly from the `score` field in the database
- Risk bands are mapped: CRITICAL → HIGH for display
- Premium calculation uses database values if available, otherwise calculates based on risk band
- Risk factors are parsed from the `reasons_json` field
- Transaction details (amount, note, platform) come from the scenario data
- The system automatically handles missing data with fallbacks

