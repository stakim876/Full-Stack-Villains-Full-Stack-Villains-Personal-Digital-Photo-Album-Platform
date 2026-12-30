import { Request, Response, NextFunction } from "express";
import { success, ZodSchema } from "zod";

const validate = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      res.status(400).json({
        success: false,
        message: "입력값이 올바르지 않습니다.",
        errors: result.error.flatten().fieldErrors,
      });
      
      return;
    }

    req.body = result.data;
    next();
  };  
};