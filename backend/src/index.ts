import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { env } from "./config/env";
import connectDB from "./config/db";
import authRouter from "./routes/auth.route";
import errorHandler from "./middlewares/error.middleware";
import path from "path";
import cardRouter from "./routes/card.route";

const app = express();

app.use(
  cors({
    origin: env.CLIENT_ORIGIN,
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());
// 저장된 카드 이미지를 브라우저가 /uploads 주소로 다시 받을 수 있게 연다.
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

app.get("/", (_req, res) => {
  res.send("최애의 포토 API Server");
});

app.get("/api/health", (_req, res) => {
  res.json({
    success: true,
    message: "서버가 정상적으로 작동하고 있습니다.",
  });
});

app.use("/api/auth", authRouter);
// 카드 생성은 로그인 쿠키가 있어야 한다. 라우트 안에서 auth가 먼저 확인한다.
app.use("/api/cards", cardRouter);
app.use(errorHandler);

const startServer = async () => {
  await connectDB();

  app.listen(Number(env.PORT), () => {
    console.log(`Server running: http://localhost:${env.PORT}`);
  });
};

startServer().catch((error) => {
  console.error("서버 시작 실패:", error);
  process.exit(1); 
});