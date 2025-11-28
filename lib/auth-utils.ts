import bcrypt from "bcryptjs"
import { SignJWT, jwtVerify } from "jose"
import { cookies } from "next/headers"
import { findUserByUsername, findUserByEmail, verifyPassword } from "./user-service"

export interface UserSession {
  id: string
  username: string
  email: string
  name: string
}

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || process.env.NEXTAUTH_SECRET || "fallback-secret-change-in-production-min-32-chars"
)
const SESSION_COOKIE_NAME = "trustsend_session"

/**
 * Authenticate user by email/username and password
 */
export async function authenticate(
  identifier: string,
  password: string
): Promise<{ success: boolean; user?: UserSession; error?: string }> {
  if (!identifier || !password) {
    return { success: false, error: "Email/username and password are required" }
  }

  const id = identifier.trim().toLowerCase()

  // Try to find user by email first, then username
  const user = (await findUserByEmail(id)) || (await findUserByUsername(id))

  if (!user) {
    return { success: false, error: "Invalid credentials" }
  }

  // Verify password
  const isValid = await verifyPassword(user, password)
  if (!isValid) {
    return { success: false, error: "Invalid credentials" }
  }

  const session: UserSession = {
    id: String(user._id),
    username: user.username,
    email: user.email,
    name: user.name || user.username,
  }

  return { success: true, user: session }
}

/**
 * Create JWT token
 */
export async function createToken(user: UserSession): Promise<string> {
  return new SignJWT({ ...user })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(JWT_SECRET)
}

/**
 * Verify JWT token
 */
export async function verifyToken(token: string): Promise<UserSession | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET)
    return payload as unknown as UserSession
  } catch {
    return null
  }
}

/**
 * Set session cookie
 */
export async function setSessionCookie(token: string): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 30 * 24 * 60 * 60, // 30 days
    path: "/",
  })
}

/**
 * Get current session from cookie
 */
export async function getSession(): Promise<UserSession | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value
  if (!token) return null
  return verifyToken(token)
}

/**
 * Clear session cookie
 */
export async function clearSession(): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.delete(SESSION_COOKIE_NAME)
}

export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(12)
  return bcrypt.hash(password, salt)
}

export async function comparePassword(password: string, hashed: string): Promise<boolean> {
  return bcrypt.compare(password, hashed)
}