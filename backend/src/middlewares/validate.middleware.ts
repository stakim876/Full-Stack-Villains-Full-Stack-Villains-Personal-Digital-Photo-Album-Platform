import { Request, Response, NextFunction } from "express";
import { success, ZodSchema } from "zod";

const validate = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      res.status(400).json({
        message: "입력값을 확인하세요.",
      });
      return;
    }

    req.body = result.data;
    next();
  };  
};

export default validate;