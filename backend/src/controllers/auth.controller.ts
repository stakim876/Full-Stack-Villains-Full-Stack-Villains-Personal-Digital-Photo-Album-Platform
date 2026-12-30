import { Request, Response } from "express";
import { getMe, loginUser, registerUser } from "../services/auth.service";
import asyncHandler from "../utils/asyncHandler";

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: false,
  maxAge: 7 * 24 * 60 * 60 * 1000,  
};

export const signup = asyncHandler(async (req: Request, res: Response) => {
  const result = await loginUser(req.body);
  
  res.cookie("token", result.token, cookieOptions);
  res.status(201).json(result.user);
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const result = await loginUser(req.body);

  res.cookie("token", result.token, cookieOptions);
  res.json(result.user);
});  

export const logout = asyncHandler(async (_req: Request, res: Response) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
  });
  res.json({ message: "로그아웃했습니다."});  
});

export const me = asyncHandler(async (req: Request, res: Response) => {
  const user = await getMe(req.userId as string);
  res.json(user);  
});

