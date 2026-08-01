import express from 'express';
import dotenv from 'dotenv';
dotenv.config();

import connectDB from './db.js';
import authRouter from './routes/auth.routes.js';
import userRouter from './routes/user.routes.js';
import cookieParser from 'cookie-parser';
import cors from "cors";
import geminiResponse from './gemini.js';


const app = express();
app.set("trust proxy", 1);
const PORT = process.env.PORT || 5001;

// Enhanced CORS configuration
const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5174"
];
if (process.env.FRONTEND_URL) {
  allowedOrigins.push(process.env.FRONTEND_URL);
  allowedOrigins.push(process.env.FRONTEND_URL.replace(/\/$/, ""));
}

const corsOptions = {
  origin: allowedOrigins,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(cookieParser());

// Serve static files from public directory
app.use(express.static('public'));

// Detailed request logging
app.use((req, res, next) => {
  console.log(`\n📍 Incoming Request: ${req.method} ${req.path}`);
  console.log('Headers:', req.headers);
  console.log('Cookies:', req.cookies);
  console.log('Body:', req.body);
  next();
});

app.use("/api/auth",authRouter);
app.use("/api/user",userRouter);





const start = async () => {
  try {
    await connectDB();
    console.log('PORT:', PORT);
    const server = app.listen(PORT, '0.0.0.0', () => {
      console.log(`✅ Server is running on port ${PORT}`);
    });
    
    server.on('error', (err) => {
      console.error('❌ Failed to start server:', err);
      process.exit(1);
    });
  } catch (error) {
    console.error("❌ Failed to start server due to DB connection error:", error);
    process.exit(1);
  }
};

start();
