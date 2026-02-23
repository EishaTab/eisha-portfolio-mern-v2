import mongoose from 'mongoose'
const URI = process.env.MONGODB_URI
if (!URI) throw new Error('Add MONGODB_URI to .env.local')
let cached = global.mongoose || (global.mongoose = { conn: null, promise: null })
export default async function connectDB() {
  if (cached.conn) return cached.conn
  if (!cached.promise) cached.promise = mongoose.connect(URI, { bufferCommands: false })
  cached.conn = await cached.promise
  return cached.conn
}
