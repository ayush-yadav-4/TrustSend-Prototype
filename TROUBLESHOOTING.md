# Troubleshooting Guide - Authentication & Demo

## 401 Unauthorized Error

### Symptoms
- Error: `POST http://localhost:3000/api/auth/callback/credentials 401 (Unauthorized)`
- Cannot sign in with demo users

### Solutions

#### 1. Check MongoDB Connection
```bash
# Verify MONGODB_URI is set
echo $MONGODB_URI  # Linux/Mac
# or check .env.local file
```

#### 2. Verify Database Collection
```javascript
// In MongoDB Compass or shell
use your_database_name
db.scenarios.findOne({ username: "user_001" })
// Should return document with password_plain: "pass_001"
```

#### 3. Check Server Console
Look for these log messages:
- `[Auth] Attempting demo user login: user_001`
- `[Scenario] Looking up username: user_001`
- `[Scenario] Found scenario: scenario_1`
- `[Auth] Successfully authenticated demo user: user_001`

If you see errors, they will indicate the issue.

#### 4. Verify Username Format
- ✅ Correct: `user_001`, `user_01`, `user_1`
- ❌ Wrong: `User_001` (case sensitive after normalization)
- ❌ Wrong: `user001` (missing underscore)

#### 5. Verify Password
- Must match `password_plain` field exactly
- For `user_001`: password is `pass_001`
- Check for extra spaces or characters

#### 6. Check Collection Name
- Collection must be named: `scenarios` (plural)
- Not `scenario` (singular)

#### 7. Restart Development Server
```bash
# Stop the server (Ctrl+C)
# Restart
npm run dev
# or
pnpm dev
```

## Demo Flow Not Working

### Issue: Scenario Not Found

**Symptoms:**
- After entering recipient, shows error
- Risk page doesn't load

**Solutions:**
1. Check recipient identifier exists in database:
   ```javascript
   db.scenarios.findOne({
     $or: [
       { recipient_handle: "ethan0" },
       { recipient_email: "peyton0@example.com" },
       { recipient_phone: "+15551000" }
     ]
   })
   ```

2. Verify scenario has required fields:
   - `recipient_handle`, `recipient_email`, or `recipient_phone`
   - `score`
   - `band`
   - `reasons_json`
   - `amount`

3. Check browser console for API errors

### Issue: Risk Score Not Displaying

**Solutions:**
1. Verify `reasons_json` is valid JSON
2. Check `score` field is a number (0-100)
3. Verify `band` field exists

## Quick Test Commands

### Test Authentication API
```bash
# This is internal, but you can check server logs
# Try logging in with:
Username: user_001
Password: pass_001
```

### Test Scenario API
```bash
curl "http://localhost:3000/api/demo/scenario?identifier=ethan0"
```

### Test Risk Evaluation API
```bash
curl -X POST http://localhost:3000/api/risk/evaluate \
  -H "Content-Type: application/json" \
  -d '{
    "useScenario": true,
    "recipientHandle": "ethan0",
    "amount": 800,
    "note": "IRS fee to release"
  }'
```

## Common Database Issues

### Issue: Collection Doesn't Exist
```javascript
// Create collection and insert data
db.scenarios.insertOne({
  scenario_id: "scenario_1",
  username: "user_001",
  password_plain: "pass_001",
  recipient_handle: "ethan0",
  // ... other fields
})
```

### Issue: Wrong Field Names
Ensure field names match exactly:
- `password_plain` (not `passwordPlain` or `password_plain_text`)
- `recipient_handle` (not `recipientHandle`)
- `reasons_json` (not `reasonsJson`)

## Environment Setup

Create `.env.local` file:
```env
MONGODB_URI=mongodb://localhost:27017/trustsend
# or
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/trustsend

NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=http://localhost:3000
```

## Still Having Issues?

1. **Check Server Logs**: Look for `[Auth]` and `[Scenario]` prefixed messages
2. **Check Browser Console**: Look for network errors
3. **Verify Data**: Ensure your JSON data is properly imported to MongoDB
4. **Test with Known Good Data**: Use `user_001` / `pass_001` with recipient `ethan0`

