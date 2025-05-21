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

export async function getBlogBySlug(slug: string) {
  try {
    const { db } = await connectToDatabase()
    const blog = await db.collection("blogs").findOne({ slug })

    if (!blog) {
      return null
    }

    return JSON.parse(JSON.stringify(blog))
  } catch (error) {
    console.error("Error fetching blog by slug:", error)
    return null
  }
}

export async function getBlogById(id: string) {
  try {
    const { db } = await connectToDatabase()
    const blog = await db.collection("blogs").findOne({ _id: new ObjectId(id) })

    if (!blog) {
      return null
    }

    return JSON.parse(JSON.stringify(blog))
  } catch (error) {
    console.error("Error fetching blog by id:", error)
    return null
  }
}
