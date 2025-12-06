import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/database.js';
import taskRoutes from './routes/taskRoutes.js';

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Connect to MongoDB on first request (lazy connection for serverless)
let dbConnected = false;
const ensureDBConnection = async (req, res, next) => {
  if (!dbConnected) {
    try {
      await connectDB();
      dbConnected = true;
    } catch (error) {
      console.error('Failed to connect to database:', error);
      return res.status(500).json({
        success: false,
        message: 'Database connection failed',
        error: error.message,
      });
    }
  }
  next();
};

// Apply DB connection middleware to API routes
app.use('/api', ensureDBConnection);

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Routes
app.use('/api/tasks', taskRoutes);

// Health check route with environment validation
app.get('/api/health', (req, res) => {
  const envCheck = {
    MONGODB_URI: !!process.env.MONGODB_URI,
    GROQ_API_KEY: !!process.env.GROQ_API_KEY,
    CORS_ORIGIN: process.env.CORS_ORIGIN || 'not set',
    NODE_ENV: process.env.NODE_ENV || 'not set',
  };

  res.json({
    success: true,
    message: 'Voice Task Tracker API is running',
    timestamp: new Date().toISOString(),
    environment: envCheck,
    dbStatus: dbConnected ? 'connected' : 'not connected',
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Global error handler:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});

// Export app for Vercel serverless
export default app;

// Start server only in non-serverless environment
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
  });
}
