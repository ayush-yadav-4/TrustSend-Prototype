import { connectToDatabase } from "./mongodb"
import bcrypt from "bcryptjs"
import { ObjectId } from "mongodb"

export interface User {
  _id?: ObjectId
  username: string
  email: string
  password: string // hashed
  name?: string
  createdAt: Date
  updatedAt: Date
}

export interface CreateUserInput {
  username: string
  email: string
  password: string
  name?: string
}

/**
 * Find user by email
 */
export async function findUserByEmail(email: string): Promise<User | null> {
  try {
    const { db } = await connectToDatabase()
    const user = await db
      .collection("users")
      .findOne({ email: email.toLowerCase().trim() })
    return user as User | null
  } catch (error) {
    console.error("[UserService] findUserByEmail error:", error)
    return null
  }
}

/**
 * Find user by username
 */
export async function findUserByUsername(username: string): Promise<User | null> {
  try {
    const { db } = await connectToDatabase()
    const user = await db
      .collection("users")
      .findOne({ username: username.toLowerCase().trim() })
    return user as User | null
  } catch (error) {
    console.error("[UserService] findUserByUsername error:", error)
    return null
  }
}

/**
 * Find user by ID
 */
export async function findUserById(id: string): Promise<User | null> {
  try {
    const { db } = await connectToDatabase()
    const user = await db
      .collection("users")
      .findOne({ _id: new ObjectId(id) })
    return user as User | null
  } catch (error) {
    console.error("[UserService] findUserById error:", error)
    return null
  }
}

/**
 * Create new user
 */
export async function createUser(input: CreateUserInput): Promise<{ success: boolean; user?: User; error?: string }> {
  try {
    const { db } = await connectToDatabase()
    
    const emailLower = input.email.toLowerCase().trim()
    const usernameLower = input.username.toLowerCase().trim()

    // Check if email already exists
    const existingEmail = await db.collection("users").findOne({ email: emailLower })
    if (existingEmail) {
      return { success: false, error: "Email already registered" }
    }

    // Check if username already exists
    const existingUsername = await db.collection("users").findOne({ username: usernameLower })
    if (existingUsername) {
      return { success: false, error: "Username already taken" }
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(input.password, 12)

    const now = new Date()
    const newUser: Omit<User, "_id"> = {
      username: usernameLower,
      email: emailLower,
      password: hashedPassword,
      name: input.name || usernameLower,
      createdAt: now,
      updatedAt: now,
    }

    const result = await db.collection("users").insertOne(newUser)
    
    return {
      success: true,
      user: { ...newUser, _id: result.insertedId } as User,
    }
  } catch (error) {
    console.error("[UserService] createUser error:", error)
    return { success: false, error: "Failed to create user" }
  }
}

/**
 * Verify user password
 */
export async function verifyPassword(user: User, password: string): Promise<boolean> {
  try {
    return await bcrypt.compare(password, user.password)
  } catch (error) {
    console.error("[UserService] verifyPassword error:", error)
    return false
  }
}
