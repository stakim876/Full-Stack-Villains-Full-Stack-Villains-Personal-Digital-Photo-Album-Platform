import mongoose from "mongoose";
import { env } from "./env";

const connectDB = async (): Promise<void> => {
  try {
    await mongoose.connect(env.MONGODB_URL);

    console.log("MongoDB 연결 성공");
    console.log(`Database: ${mongoose.connection.name}`);
  } catch (error) {
    console.error("MongoDB 연결 실패:", error);
    throw error;
  } 
};

export default connectDB;