"use server"

import { connectToDatabase } from "@/lib/mongodb"
import { hash } from "bcryptjs"

interface RegisterUserParams {
  name: string
  email: string
  password: string
}

export async function registerUser({ name, email, password }: RegisterUserParams) {
  try {
    const { db } = await connectToDatabase()

    // Prevent demo users from signing up (user_001 to user_150)
    const usernamePattern = /^user_\d{1,3}$/
    if (usernamePattern.test(email.toLowerCase().trim())) {
      return { success: false, error: "Demo users cannot be created. Please use existing demo accounts (user_001 to user_150)." }
    }

    // Check if user already exists
    const existingUser = await db.collection("users").findOne({ email: email.toLowerCase().trim() })

    if (existingUser) {
      return { success: false, error: "User with this email already exists" }
    }

    // Validate password
    if (password.length < 6) {
      return { success: false, error: "Password must be at least 6 characters long" }
    }

    // Hash the password
    const hashedPassword = await hash(password, 10)

    // Create the user
    const result = await db.collection("users").insertOne({
      name,
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      createdAt: new Date(),
    })

    console.log(`[Auth] Successfully registered user: ${email}`)
    return { success: true, id: result.insertedId }
  } catch (error) {
    console.error("[Auth] Error registering user:", error)
    return { success: false, error: "Failed to register user" }
  }
}
