import mongoose from "mongoose";
import { ENV } from "../config/env.config.js";
import { User } from "../database/models/user";

let isConnected = false;

export const connectDB = async () => {
  try {
    if (isConnected) return;
    const conn = await mongoose.connect(ENV.MONGO_URI);
    isConnected = conn.connections[0].readyState === 1;
    console.log("MongoDB Connected");
    await User.syncIndexes();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};
