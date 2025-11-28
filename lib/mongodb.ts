import { MongoClient, MongoClientOptions } from "mongodb"

if (!process.env.MONGODB_URI) {
  throw new Error('Invalid/Missing environment variable: "MONGODB_URI"')
}

const uri = "mongodb+srv://Ayush-yadav:ayush04@cluster0.kfhbvrm.mongodb.net/Trustsend"

// Connection options with timeout settings
const options: MongoClientOptions = {
  serverSelectionTimeoutMS: 10000, // 10 seconds instead of 30
  socketTimeoutMS: 45000, // 45 seconds
  connectTimeoutMS: 10000, // 10 seconds
  maxPoolSize: 10,
  minPoolSize: 1,
  retryWrites: true,
  retryReads: true,
}

let client: MongoClient | undefined
let clientPromise: Promise<MongoClient>

if (process.env.NODE_ENV === "development") {
  // In development mode, use a global variable so that the value
  // is preserved across module reloads caused by HMR (Hot Module Replacement).
  const globalWithMongo = global as typeof globalThis & {
    _mongoClientPromise?: Promise<MongoClient>
  }

  if (!globalWithMongo._mongoClientPromise) {
    client = new MongoClient(uri, options)
    globalWithMongo._mongoClientPromise = client.connect().catch((error) => {
      console.error("[MongoDB] Connection error:", error)
      throw error
    })
  }
  clientPromise = globalWithMongo._mongoClientPromise
} else {
  // In production mode, it's best to not use a global variable.
  client = new MongoClient(uri, options)
  clientPromise = client.connect().catch((error) => {
    console.error("[MongoDB] Connection error:", error)
    throw error
  })
}

// Export a module-scoped MongoClient promise. By doing this in a
// separate module, the client can be shared across functions.
export default clientPromise

export async function connectToDatabase() {
  try {
    const client = await clientPromise
    const db = client.db()
    // Test the connection
    await db.admin().ping()
    return { client, db }
  } catch (error) {
    console.error("[MongoDB] Failed to connect to database:", error)
    throw new Error("Failed to connect to MongoDB. Please check your MONGODB_URI and ensure MongoDB is running.")
  }
}
