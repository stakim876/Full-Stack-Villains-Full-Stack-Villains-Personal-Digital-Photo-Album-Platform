import { Request, Response, NextFunction, response } from "express";
import AppError from "../utils/AppError";

// Express 오류 미들웨어는 인자가 4개여야 한다.
// 앞에서 next(error)로 넘어온 오류를 여기서 상태 코드와 메시지로 바꾼다.
const errorHandler = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  // 우리가 의도해서 던진 오류는 사용자에게 보여 줄 문구와 상태 코드를 이미 갖고 있다.
  if (error instanceof AppError) {
    res.status(error.statusCode).json({ message: error.message });
    return;
  }

  // 예상하지 못한 오류는 내부 내용을 응답에 넣지 않는다.
  // 스택이나 DB 오류를 그대로 주면 서버 구조가 노출된다.
  console.error(error);
  res.status(500).json({ message: "서버 오류가 발생했습니다." });
};

export default errorHandler;
