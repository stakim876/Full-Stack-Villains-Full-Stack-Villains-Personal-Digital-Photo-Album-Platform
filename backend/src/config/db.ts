import mongoose from "mongoose";
import { env } from "./env";

// MongoDB 연결을 한곳에서 담당한다.
// 연결 실패를 여기서 다시 throw하는 이유는, 서버가 DB 없이 요청을 받기 시작하지 않게 하려는 것이다.
const connectDB = async (): Promise<void> => {
  try {
    await mongoose.connect(env.MONGODB_URL);

    console.log("MongoDB 연결 성공");
    // 연결된 DB 이름을 남겨 두면, 개발 DB와 다른 DB에 붙었는지 바로 확인할 수 있다.
    console.log(`Database: ${mongoose.connection.name}`);
  } catch (error) {
    console.error("MongoDB 연결 실패:", error);
    throw error;
  }
};

export default connectDB;
