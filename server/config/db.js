import mongoose from "mongoose";

// Centralized MongoDB connection helper
export const connectDB = async () => {
  try {
    const isTest = process.env.NODE_ENV === "test";
    const mongoUri =
      (isTest ? process.env.MONGO_URI_TEST : process.env.MONGO_URI) ||
      (isTest
        ? "mongodb://localhost:27017/shree_match_test"
        : "mongodb://localhost:27017/shree_match");
    await mongoose.connect(mongoUri, {
      autoIndex: true
    });
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};

