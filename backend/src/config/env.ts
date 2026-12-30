import dotenv from "dotenv";

dotenv.config();

const MONGODB_URL = process.env.MONGODB_URL;
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";
const PORT = process.env.PORT || "4000";
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:3000"; 

if (!MONGODB_URL) {
  throw new Error(".env 파일에 MONGODB_URL가 설정되지 않았습니다.");  
}

if (!JWT_SECRET) {
  throw new Error(".env 파일에 JWT_SECRET가 설정되지 않았습니다.");  
}

export const env = {
  MONGODB_URL,  
  JWT_SECRET,
  JWT_EXPIRES_IN,
  PORT,
  CLIENT_ORIGIN,
};