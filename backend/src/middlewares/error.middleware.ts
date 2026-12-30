import { Request, Response, NextFunction, response } from "express";
import AppError from "../utils/AppError";

const errorHandler = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
 if (error instanceof AppError) {
    res.status(error.statusCode).json({ message: error.message });
    return;
 }         

 console.error(error);
 res.status(500).json({ message: "서버 오류가 발생했습니다." });
};

export default errorHandler;