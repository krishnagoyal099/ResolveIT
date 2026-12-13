import mongoose from 'mongoose';

/**
 * Global cache object to reuse MongoDB connections across warm Vercel Serverless invocations.
 * Prevents connection pool exhaustion during concurrent requests.
 */
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

/**
 * Establishes or retrieves a cached connection to MongoDB Atlas
 * @returns {Promise< typeof mongoose >}
 */
export const connectDB = async () => {
  // If mongoosealready has an active connection (e.g. injected during testing), reuse it
  if (mongoose.connection.readyState === 1) {
    return mongoose;
  }

  if (cached.conn) {
    return cached.conn;
  }

  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error(
      'CRITICAL: MONGODB_URI environment variable is not defined. Please configure it in .env or Vercel settings.'
    );
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    };

    cached.promise = mongoose
      .connect(mongoUri, opts)
      .then((mongooseInstance) => {
        if (process.env.NODE_ENV !== 'test') {
          console.log(`✅ MongoDB Connected: ${mongooseInstance.connection.host}`);
        }
        return mongooseInstance;
      })
      .catch((error) => {
        cached.promise = null;
        console.error(`❌ MongoDB Connection Error: ${error.message}`);
        throw error;
      });
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw error;
  }

  return cached.conn;
};

export default connectDB;