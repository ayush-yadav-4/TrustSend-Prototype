# Quick Reference - TrustSend Demo

## Authentication

### Demo Users
- **Username**: `user_001` to `user_150`
- **Password**: `pass_001` to `pass_150`
- **Login URL**: `/auth/signin`

### Example Login
```
Username: user_001
Password: pass_001
```

## Demo Testing

### Quick Test Flow
1. Go to `/demo/start` → Click "Start Demo"
2. Enter recipient identifier (handle/email/phone)
3. View risk assessment
4. Choose protection or opt out
5. Review and send payment
6. See confirmation

### Example Recipients from Your Data

| Recipient Handle | Email | Phone | Risk Score | Band |
|-----------------|-------|-------|------------|------|
| `ethan0` | `peyton0@example.com` | `+15551000` | 85 | HIGH |
| `sam1` | `isabella1@example.com` | `+15551001` | 100 | HIGH |
| `blake2` | `drew2@example.com` | `+15551002` | 50 | MEDIUM |

## Test Scenarios

### High Risk Test
```
Recipient: ethan0
Expected: Score 85, HIGH risk, Premium ~4-8%
```

### Critical Risk Test
```
Recipient: sam1
Expected: Score 100, HIGH risk, Higher premium
```

### Medium Risk Test
```
Recipient: blake2
Expected: Score 50, MEDIUM risk, Lower premium
```

## API Endpoints

```
GET  /api/demo/scenario?identifier=<handle|email|phone>
GET  /api/demo/scenario?random=true
POST /api/risk/evaluate
```

## Important Notes

- Demo uses `password_plain` field for authentication (not hashed password)
- Risk scores come directly from database `score` field
- Risk bands: CRITICAL → HIGH, MEDIUM → MEDIUM, LOW → LOW
- Premium: Uses `premium_percent`/`premium_amount` if available, otherwise calculates
- Session data stored in browser sessionStorage

## Troubleshooting

**Scenario not found?**
- Check MongoDB connection
- Verify recipient identifier exists in database
- System will use random scenario as fallback

**Authentication fails?**
- Verify username format: `user_001` (not `user_1`)
- Check password matches: `pass_001` (case-sensitive)
- Ensure `password_plain` field exists in scenario

**Risk score wrong?**
- Check `score` field in database
- Verify `reasons_json` is valid JSON
- Check browser console for errors

