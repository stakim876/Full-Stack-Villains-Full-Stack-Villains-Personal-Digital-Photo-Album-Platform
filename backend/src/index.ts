import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Fullstack Villains API Server");
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "서버가 정상적으로 작동하고 있습니다.",
  });
});

if (!MONGODB_URI) {
  console.error("❌ .env 파일에 MONGODB_URI가 설정되지 않았습니다.");
  process.exit(1);
}

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("✅ MongoDB 연결 성공!");
    app.listen(PORT, () => {
      console.log(`Server running: http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("❌ MongoDB 연결 실패:", error);
  });
