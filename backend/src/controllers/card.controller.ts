import { Request, Response } from "express";
import asyncHandler from "../utils/asyncHandler";
import { assertCardInput, createCard } from "../services/card.service";

export const create = asyncHandler(async (req: Request, res: Response) => {
  const data = assertCardInput(req.body, Boolean(req.file));
  // 파일 내용은 DB에 넣지 않는다. 브라우저가 다시 받을 주소만 저장한다.
  const imageUrl = `/uploads/${req.file?.filename}`;
  // userId는 auth 미들웨어가 쿠키를 확인한 뒤 넣어 준다. 요청 본문의 작성자를 믿지 않는다.
  const card = await createCard(req.userId as string, data, imageUrl);

  // 201은 새 카드가 만들어졌다는 뜻이다.
  res.status(201).json(card);
});
