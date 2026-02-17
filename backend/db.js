import mongoose from "mongoose";

const DEFAULT_MONGODB_URL = 'mongodb://127.0.0.1:27017/virtualAssistant';

const connectDB = async () => {
  const mongoUrl = process.env.MONGODB_URL || DEFAULT_MONGODB_URL;

  if (!process.env.MONGODB_URL) {
    console.warn(
      "Warning: MONGODB_URL is not set — falling back to local MongoDB at",
      DEFAULT_MONGODB_URL
    );
  }

  try {
    // Connect using the driver defaults — these options are no longer supported
    await mongoose.connect(mongoUrl);
    console.log("MongoDB connected successfully to", mongoUrl);
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    throw error;
  }
};

export { connectDB };
export default connectDB;
    