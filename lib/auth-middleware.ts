import { getSession } from "@/lib/auth-utils"

export async function requireAuth() {
  const session = await getSession()
  if (!session?.id) {
    throw new Error("Authentication required")
  }
  return session
}