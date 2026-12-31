import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import AppError from "../utils/AppError";

// 로그인이 필요한 요청 앞에서 쿠키의 토큰을 확인한다.
// 확인에 실패하면 컨트롤러까지 가지 않고 401로 끝낸다.
const auth = (req: Request, _res: Response, next: NextFunction): void => {
  const token = req.cookies?.token;

  if (!token) {
    next(new AppError("로그인이 필요합니다.", 401));
    return;
  }

  try {
    // verify는 서명이 맞는지, 만료되지 않았는지 함께 본다.
    const payload = jwt.verify(token, env.JWT_SECRET);

    if (typeof payload === "string" || !payload.userId) {
      next(new AppError("로그인이 필요합니다.", 401));
      return;
    }

    // 이후 컨트롤러는 쿠키를 다시 열지 않고 req.userId만 사용한다.
    req.userId = String(payload.userId);
    next();
  } catch {
    // 만료, 위조, 다른 비밀키로 만든 토큰은 모두 로그인 필요로 처리한다.
    next(new AppError("로그인이 필요합니다.", 401));
  }
};

export default auth;
