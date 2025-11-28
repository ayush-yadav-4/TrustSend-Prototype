# TrustSend Demo Testing Guide

## Overview

This guide explains how to test the demo functionality using the scenario data stored in MongoDB. The demo system uses pre-defined scenarios from the database instead of user input for risk calculations.

## Authentication

### Demo Users (user_001 to user_150)

The system supports username-based authentication for demo users:
- **Username format**: `user_001`, `user_002`, ..., `user_150`
- **Password format**: `pass_001`, `pass_002`, ..., `pass_150`
- **Authentication**: Uses plain text password comparison from `password_plain` field in scenarios collection

### How to Login

1. Navigate to `/auth/signin`
2. Enter username (e.g., `user_001`) in the email/username field
3. Enter corresponding password (e.g., `pass_001`)
4. Click "Sign In"

**Note**: Regular users can still use email/password authentication from the `users` collection.

## Demo Flow Testing

### Step 1: Start Demo
- Navigate to `/demo` or `/demo/start`
- Click "Start Demo" button
- This clears any previous demo data and initializes the session

### Step 2: Enter Recipient
- Navigate to `/demo/recipient`
- Enter one of the following identifiers from your scenario data:
  - **Recipient Handle**: e.g., `ethan0`, `sam1`, `blake2`
  - **Recipient Email**: e.g., `peyton0@example.com`, `isabella1@example.com`
  - **Recipient Phone**: e.g., `+15551000`, `+15551001`
- Click "Next"

**Important**: The system will look up the scenario in MongoDB based on this identifier. If not found, it will use a random scenario.

### Step 3: Analyzing (Automatic)
- The system automatically fetches the scenario from MongoDB
- Shows progress indicators:
  - Checking account age and history
  - Analyzing past transactions
  - Verifying recipient identity
  - Scanning note content for risk indicators
  - Checking watchlists and sanctions
  - Evaluating device and location signals
  - Calculating final risk score
- Automatically transitions to Risk page after ~3 seconds

### Step 4: Risk & Insurance Offer
- Displays large risk score (0-100) with color coding:
  - **Green**: Low Risk (0-24)
  - **Amber**: Medium Risk (25-59)
  - **Red**: High Risk (60-100)
- Shows risk factors as chips/badges
- Displays premium percentage and amount
- Options:
  - **"Protect & Send"**: Proceeds to Terms & Conditions
  - **"No Protection"**: Shows opt-out confirmation dialog

### Step 5: Terms & Conditions (if protection chosen)
- Shows coverage summary
- Collapsible full legal text
- Checkbox: "I agree"
- Button: "Accept" (disabled until checkbox is checked)
- After acceptance, proceeds to Review page

### Step 6: Review & Send
- Shows payment recap:
  - Recipient
  - Amount
  - Protection fee (if opted in)
  - Total to send
- Button: "Send Payment"
- After clicking, processes payment and shows confirmation

### Step 7: Confirmation
- Shows "Payment Sent ✅"
- Badge indicating protection status:
  - "Insured by TrustSend" (if protected)
  - "No protection chosen" (if opted out)
- Transaction details
- Options:
  - "Run Another Demo"
  - "View Risk Report"

## Example Test Cases

### Test Case 1: High Risk Scenario (user_001)

**Input:**
- Recipient Handle: `ethan0`
- OR Recipient Email: `peyton0@example.com`
- OR Recipient Phone: `+15551000`

**Expected Output:**
- **Risk Score**: 85
- **Risk Band**: HIGH (CRITICAL mapped to HIGH)
- **Risk Factors**:
  - Recipient account 7–30 days (15 points)
  - Recipient on internal watchlist (30 points)
  - Amount >10× user median (20 points)
  - Unusual send time (5 points)
  - Risky keywords in note (15 points)
- **Transaction Details**:
  - Amount: $800
  - Platform: CashApp
  - Transaction Type: friends
  - Note: "IRS fee to release"
- **Premium**: Calculated based on risk band (typically 4-8% for HIGH risk)

### Test Case 2: Critical Risk Scenario (user_002)

**Input:**
- Recipient Handle: `sam1`
- OR Recipient Email: `isabella1@example.com`
- OR Recipient Phone: `+15551001`

**Expected Output:**
- **Risk Score**: 100
- **Risk Band**: HIGH (CRITICAL mapped to HIGH)
- **Risk Factors**:
  - Recipient account <7 days (25 points)
  - Recipient unverified (10 points)
  - >=10 unique senders in 24h (25 points)
  - Recipient rapidly forwarding funds (10 points)
  - Amount >10× user median (20 points)
  - Jailbroken/rooted device (10 points)
  - Risky keywords in note (15 points)
  - Goods/services to a new recipient (5 points)
  - No prior history with recipient (5 points)
  - Overpayment & refund pattern (15 points)
- **Transaction Details**:
  - Amount: $600
  - Platform: Zelle
  - Transaction Type: goods
  - Note: "puppy deposit"
- **Premium**: Higher premium due to maximum risk score

### Test Case 3: Low Risk Scenario (user_003)

**Input:**
- Recipient Handle: `blake2`
- OR Recipient Email: `drew2@example.com`
- OR Recipient Phone: `+15551002`

**Expected Output:**
- **Risk Score**: Lower score (check your data)
- **Risk Band**: LOW or MEDIUM
- **Transaction Details**:
  - Amount: $15
  - Platform: Other
  - Transaction Type: goods
  - Note: "gift card buy"
- **Premium**: Lower premium for lower risk

## Testing Checklist

### Authentication Testing
- [ ] Login with `user_001` / `pass_001`
- [ ] Login with `user_050` / `pass_050`
- [ ] Login with `user_150` / `pass_150`
- [ ] Verify invalid username is rejected
- [ ] Verify invalid password is rejected

### Demo Flow Testing
- [ ] Test with recipient handle
- [ ] Test with recipient email
- [ ] Test with recipient phone
- [ ] Test with non-existent recipient (should use random scenario)
- [ ] Test "Protect & Send" flow
- [ ] Test "No Protection" flow with opt-out confirmation
- [ ] Test Terms & Conditions acceptance
- [ ] Verify payment confirmation shows correct badge

### Risk Calculation Testing
- [ ] Verify risk score matches scenario data
- [ ] Verify risk band is correctly mapped (CRITICAL → HIGH)
- [ ] Verify risk reasons are displayed correctly
- [ ] Verify premium calculation (4-8% range for HIGH risk)
- [ ] Verify transaction details match scenario

### Edge Cases
- [ ] Test with scenario that has null premium_percent
- [ ] Test with scenario that has null premium_amount
- [ ] Test with empty reasons_json
- [ ] Test with missing scenario data

## Database Schema

The scenarios collection should have the following structure:

```json
{
  "scenario_id": "scenario_1",
  "username": "user_001",
  "password_plain": "pass_001",
  "recipient_handle": "ethan0",
  "recipient_email": "peyton0@example.com",
  "recipient_phone": "+15551000",
  "score": 85,
  "band": "CRITICAL",
  "reasons_json": "[{...}]",
  "premium_percent": null,
  "premium_amount": null,
  "amount": 800,
  "platform": "CashApp",
  "transaction_type": "friends",
  "note": "IRS fee to release",
  // ... other fields
}
```

## API Endpoints

### Demo Scenario Lookup
- **GET** `/api/demo/scenario?identifier=<handle|email|phone>`
- **GET** `/api/demo/scenario?random=true`

### Risk Evaluation
- **POST** `/api/risk/evaluate`
  ```json
  {
    "useScenario": true,
    "recipientHandle": "ethan0",
    "amount": 800,
    "note": "IRS fee to release"
  }
  ```

## Troubleshooting

### Scenario Not Found
- Verify MongoDB connection string in `.env`
- Check that scenarios collection exists
- Verify scenario data includes recipient_handle, recipient_email, or recipient_phone
- Check browser console for errors

### Authentication Fails
- Verify username matches pattern `user_\d{3}`
- Check that `password_plain` field exists in scenario
- Verify password matches exactly (case-sensitive)

### Risk Score Not Displaying
- Check that `score` field exists in scenario
- Verify `reasons_json` is valid JSON
- Check browser console for parsing errors

## Quick Test Commands

### Using curl (for API testing)

```bash
# Get scenario by recipient handle
curl "http://localhost:3000/api/demo/scenario?identifier=ethan0"

# Get random scenario
curl "http://localhost:3000/api/demo/scenario?random=true"

# Evaluate risk
curl -X POST http://localhost:3000/api/risk/evaluate \
  -H "Content-Type: application/json" \
  -d '{
    "useScenario": true,
    "recipientHandle": "ethan0",
    "amount": 800,
    "note": "IRS fee to release"
  }'
```

## Notes

- The demo uses sessionStorage to maintain state between pages
- Clearing browser sessionStorage will reset the demo
- Risk scores and bands come directly from the database
- Premium calculation falls back to default if premium_percent/premium_amount are null
- The system automatically maps CRITICAL band to HIGH for display

