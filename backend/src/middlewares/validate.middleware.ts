import { Request, Response, NextFunction } from "express";
import { success, ZodSchema } from "zod";

// 스키마를 받아 요청마다 재사용하는 미들웨어를 만든다.
// 라우트마다 if문으로 검사하지 않고, 가입과 로그인 규칙을 스키마 파일에 모아 두기 위한 구조다.
const validate = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      // 실패하면 컨트롤러를 호출하지 않는다.
      res.status(400).json({
        message: "입력값을 확인하세요.",
      });
      return;
    }

    // trim처럼 스키마가 바꾼 값을 다시 body에 넣는다.
    // 이후 서비스는 정리된 입력만 받는다.
    req.body = result.data;
    next();
  };
};

export default validate;
