// Import the PrismaClient from the generated Prisma client
// This gives us TypeScript types and methods to interact with our database
import { PrismaClient } from "@/generated/prisma"

// SINGLETON PATTERN: Ensure only one database connection exists
// Why? In development, Next.js hot-reloads frequently, which could create
// multiple database connections and crash your app
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined  // Type assertion to add prisma property
}

// Create a single Prisma instance that persists across hot reloads
// If one already exists (from previous hot reload), use it
// If not, create a new one
export const db = globalForPrisma.prisma ?? new PrismaClient()

// In development, store the instance globally so it persists across hot reloads
// In production, this doesn't matter since the server doesn't hot-reload
if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = db
}

// Export the database client as 'db'
// Now anywhere in your app, you can import { db } and use it like:
// const users = await db.user.findMany()
// const newUser = await db.user.create({ data: { name: "John" } })