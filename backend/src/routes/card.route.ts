import { Router } from "express";
import auth from "../middlewares/auth.middleware";
import upload from "../middlewares/upload.middleware";
import { create } from "../controllers/card.controller";
import AppError from "../utils/AppError";

const cardRouter = Router();

cardRouter.post(
  "/",
  // 로그인하지 않은 요청은 파일을 받기 전에 끝낸다.
  auth,
  (req, res, next) => {
    // 이미지 필드 이름은 화면의 input name과 같아야 한다.
    upload.single("image")(req, res, (error) => {
      if (!error) {
        next();
        return;
      }

      // 용량 초과도 이미지 문제로 본다. 명세의 실패 문구를 하나로 맞춘다.
      if (error instanceof AppError) {
        next(error);
        return;
      }

      next(new AppError("이미지를 첨부하세요.", 400));
    });
  },
  create
);

export default cardRouter;
