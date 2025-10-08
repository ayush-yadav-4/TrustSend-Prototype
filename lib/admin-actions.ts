"use server"

import { cookies } from "next/headers"
import { sign } from "jsonwebtoken"
import { verifyAdminCredentials } from "@/lib/admin-auth"

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key"

export async function loginAdmin(username: string, password: string) {
  const isValid = await verifyAdminCredentials(username, password)

  if (isValid) {
    const token = sign({ username }, JWT_SECRET, { expiresIn: "1d" })
    cookies().set("admin_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24, // 1 day
      path: "/",
    })

    return { success: true }
  }

  return { success: false, error: "Invalid credentials" }
}

export async function logoutAdmin() {
  cookies().delete("admin_token")
  return { success: true }
}
