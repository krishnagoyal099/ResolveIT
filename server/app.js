import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import issueRoutes from './routes/issueRoutes.js';
import notFoundMiddleware from './middleware/notFoundMiddleware.js';
import errorMiddleware from './middleware/errorMiddleware.js';

dotenv.config();

const app = express();

app.use(helmet());

const allowedOrigins = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.split(',').map((origin) => origin.trim())
  : ['http://localhost:5173', 'http://127.0.0.1:5173'];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      // Allow Vercel preview and production URLs seamlessly
      if (origin.endsWith('.vercel.app')) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} not allowed by CORS`));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ extended: true, limit: '16kb' }));

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'ResolveIt API is running. Report it. Track it. Resolve it.',
    version: '1.0.0',
  });
});

// Ensure MongoDB connection is active before handling API requests (vital for Vercel Serverless)
app.use('/api', async (req, res, next) => {
  try {
    if (process.env.SKIP_DB_MIDDLEWARE !== 'true') {
      await connectDB();
    }
    next();
  } catch (error) {
    next(error);
  }
});

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'ResolveIt API is healthy',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/issues', issueRoutes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;