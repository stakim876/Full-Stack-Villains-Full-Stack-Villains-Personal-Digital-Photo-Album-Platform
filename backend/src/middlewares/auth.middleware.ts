import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import AppError from "../utils/AppError";

const auth = (req: Request, _res: Response, next: NextFunction): void => {
  const token = req.cookies?.token;

  if (!token) {
    next(new AppError("로그인이 필요합니다.", 401));
    return;
  }

  try {
    const payload = jwt.verify(token, env.JWT_SECRET);

    if (typeof payload === "string" || !payload.userId) {
      next(new AppError("로그인이 필요합니다.", 401));
      return;
    }

    req.userId = String(payload.userId);
    next();
  } catch {
    next(new AppError("로그인이 필요합니다.", 401));
  }
};

export default auth;