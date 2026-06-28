import mongoose from "mongoose";

// NOTE: do NOT read or validate MONGODB_URI at module level.
// Next.js imports this module during `next build` to collect page data,
// and env vars are not available at that point. The check belongs inside
// connectDB() so it only runs at request time.

declare global {
  // eslint-disable-next-line no-var
  var _mongooseCache:
    | {
        conn: typeof mongoose | null;
        promise: Promise<typeof mongoose> | null;
      }
    | undefined;
}

const cached = global._mongooseCache ?? { conn: null, promise: null };
global._mongooseCache = cached;

export async function connectDB(): Promise<typeof mongoose> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI environment variable is not defined");

  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(uri, {
      bufferCommands: false,
      dbName: "crib",
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
