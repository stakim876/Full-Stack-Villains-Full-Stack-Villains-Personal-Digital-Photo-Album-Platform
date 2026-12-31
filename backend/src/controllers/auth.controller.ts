import { Request, Response } from "express";
import { getMe, loginUser, registerUser } from "../services/auth.service";
import asyncHandler from "../utils/asyncHandler";

// 토큰을 httpOnly 쿠키에 담는다.
// JavaScript가 쿠키를 읽지 못하므로, XSS가 나도 localStorage보다 토큰을 가져가기 어렵다.
// sameSite lax는 다른 사이트에서 온 요청에 쿠키가 실리는 범위를 줄인다.
// secure false는 로컬 http 개발용이다. 배포해서 https를 쓰면 true로 바꿔야 한다.
const cookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: false,
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

export const signup = asyncHandler(async (req: Request, res: Response) => {
  const result = await registerUser(req.body);

  // 가입과 동시에 로그인 쿠키를 심는다. 201은 새 자원이 만들어졌다는 뜻이다.
  res.cookie("token", result.token, cookieOptions);
  res.status(201).json(result.user);
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const result = await loginUser(req.body);

  res.cookie("token", result.token, cookieOptions);
  // 토큰 자체는 응답 본문에 넣지 않는다. 프론트가 토큰을 저장할 필요가 없게 하려는 것이다.
  res.json(result.user);
});

export const logout = asyncHandler(async (_req: Request, res: Response) => {
  // 서버가 쿠키를 지우면 브라우저가 다음 요청에 토큰을 보내지 않는다.
  // clearCookie 옵션은 쿠키를 심을 때와 같아야 브라우저가 같은 쿠키로 인식한다.
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
  });
  res.json({ message: "로그아웃했습니다." });
});

export const me = asyncHandler(async (req: Request, res: Response) => {
  // userId는 auth 미들웨어가 토큰을 확인한 뒤 넣어 준다.
  const user = await getMe(req.userId as string);
  res.json(user);
});
