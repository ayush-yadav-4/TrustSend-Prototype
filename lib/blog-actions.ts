"use server"

import { connectToDatabase } from "@/lib/mongodb"
import { ObjectId } from "mongodb"

export async function getBlogs() {
  try {
    const { db } = await connectToDatabase()
    const blogs = await db.collection("blogs").find({}).sort({ createdAt: -1 }).toArray()

    return JSON.parse(JSON.stringify(blogs))
  } catch (error) {
    console.error("Error fetching blogs:", error)
    return []
  }
}

interface BlogData {
  title: string
  content: string
  author?: string
  slug?: string
  published?: boolean
  [key: string]: unknown
}

interface CreateBlogResult {
  success: boolean
  id?: ObjectId
  error?: string
}

export async function createBlog(blogData: BlogData): Promise<CreateBlogResult> {
  try {
    const { db } = await connectToDatabase()

    const newBlog = {
      ...blogData,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const result = await db.collection("blogs").insertOne(newBlog)

    return { success: true, id: result.insertedId }
  } catch (error) {
    console.error("Error creating blog:", error)
    return { success: false, error: "Failed to create blog" }
  }
}

export async function updateBlog(id, blogData) {
  try {
    const { db } = await connectToDatabase()

    const updatedBlog = {
      ...blogData,
      updatedAt: new Date(),
    }

    await db.collection("blogs").updateOne({ _id: new ObjectId(id) }, { $set: updatedBlog })

    return { success: true }
  } catch (error) {
    console.error("Error updating blog:", error)
    return { success: false, error: "Failed to update blog" }
  }
}

export async function deleteBlog(id) {
  try {
    const { db } = await connectToDatabase()

    await db.collection("blogs").deleteOne({ _id: new ObjectId(id) })

    return { success: true }
  } catch (error) {
    console.error("Error deleting blog:", error)
    return { success: false, error: "Failed to delete blog" }
  }
}
