import { verify } from "jsonwebtoken"

const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin"
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123"
const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key"

export async function verifyAdminCredentials(username: string, password: string) {
  return username === ADMIN_USERNAME && password === ADMIN_PASSWORD
}

export async function verifyAdminAuth(token: string) {
  try {
    verify(token, JWT_SECRET)
    return true
  } catch (error) {
    return false
  }
}
