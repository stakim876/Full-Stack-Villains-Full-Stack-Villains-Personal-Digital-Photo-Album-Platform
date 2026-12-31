import { Request, Response, NextFunction, RequestHandler } from "express";

// async 컨트롤러에서 난 오류는 Express가 자동으로 잡지 못할 수 있다.
// Promise 거부를 catch해서 next(error)로 넘기면, 오류 미들웨어가 한곳에서 응답한다.
const asyncHandler = (
  fn: (
    req: Request,
    res: Response,
    next: NextFunction
  ) => Promise<unknown>
): RequestHandler => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

export default asyncHandler;
