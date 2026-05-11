import mongoose, { Mongoose } from "mongoose";
import { env } from "../configs/env.config";

/**
 * MongoDB connection configuration interface
 * Ensures type-safe connection caching in Node.js global scope
 */
interface MongooseCache {
  conn: Mongoose | null;
  promise: Promise<Mongoose> | null;
}

/**
 * Access the global cache object, creating it if necessary.
 * This prevents TypeScript errors when accessing global properties.
 */
declare global {
  var mongooseCache: MongooseCache | undefined;
}

/**
 * Get or create the cached MongoDB connection promise.
 * During development, this prevents multiple connection attempts which can
 * cause connection pool exhaustion.
 *
 * @returns Promise<Mongoose> - The Mongoose connection instance
 */
async function dbConnect(): Promise<Mongoose> {
  // Initialize the cache if it doesn't exist
  if (!global.mongooseCache) {
    global.mongooseCache = { conn: null, promise: null };
  }

  const cache = global.mongooseCache;

  // Return cached connection if already established
  if (cache.conn) {
    return cache.conn;
  }

  // If connection promise is in progress, wait for it
  if (cache.promise) {
    return cache.promise;
  }

  // Validate that MongoDB URI is configured
  const mongodbUri = env.mongodbUri;
  if (!mongodbUri) {
    throw new Error('MONGODB_URI environment variable is not defined');
  }

  // Create new connection promise
  cache.promise = mongoose
    .connect(mongodbUri, {
      // Connection pool settings for optimal performance
      maxPoolSize: 10,
      minPoolSize: 5,
      serverSelectionTimeoutMS: 5000,
    })
    .then((mongoose) => {
      cache.conn = mongoose;
      return mongoose;
    })
    .catch((error) => {
      // Clear the promise on connection failure to allow retry
      cache.promise = null;
      throw error;
    });

  return cache.promise;
}

/**
 * Disconnect from MongoDB
 * Useful for cleanup in tests or when gracefully shutting down the application
 */
async function dbDisconnect(): Promise<void> {
  if (global.mongooseCache?.conn) {
    await global.mongooseCache.conn.disconnect();
    global.mongooseCache.conn = null;
    global.mongooseCache.promise = null;
  }
}

export { dbConnect, dbDisconnect };
