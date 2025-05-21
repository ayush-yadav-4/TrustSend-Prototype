import { connectToDatabase } from "@/lib/mongodb"
import { ObjectId } from "mongodb"

export async function getUserProfile(userId: string) {
  try {
    const { db } = await connectToDatabase()
    const user = await db.collection("users").findOne({ _id: new ObjectId(userId) })

    if (!user) {
      return null
    }

    // Mock transactions for demo purposes
    // In a real app, these would be fetched from a transactions collection
    const mockTransactions = [
      {
        id: "1",
        amount: 100.0,
        description: "Payment to John Doe",
        date: new Date("2025-05-01"),
        status: "protected",
      },
      {
        id: "2",
        amount: 50.0,
        description: "Payment to Jane Smith",
        date: new Date("2025-04-28"),
        status: "protected",
      },
      {
        id: "3",
        amount: 75.5,
        description: "Payment to Bob Johnson",
        date: new Date("2025-04-25"),
        status: "pending",
      },
    ]

    return {
      ...user,
      transactions: mockTransactions,
    }
  } catch (error) {
    console.error("Error fetching user profile:", error)
    return null
  }
}

export async function updateUserProfile(userId: string, profileData: any) {
  try {
    const { db } = await connectToDatabase()

    await db
      .collection("users")
      .updateOne({ _id: new ObjectId(userId) }, { $set: { ...profileData, updatedAt: new Date() } })

    return { success: true }
  } catch (error) {
    console.error("Error updating user profile:", error)
    return { success: false, error: "Failed to update profile" }
  }
}
