import { PhotoCard } from "../models/PhotoCard";
import { Ownership } from "../models/Ownership";
import AppError from "../utils/AppError";
import { createCardSchema, CreateCardInput } from "../schemas/card.schema";

export const createCard = async (
  userId: string,
  data: CreateCardInput,
  imageUrl: string
) => {
  // 카드 정보와 보유 수량을 나눈다. 나중에 구매와 교환은 보유 수량만 바꾸면 된다.
  const card = await PhotoCard.create({
    creatorId: userId,
    name: data.name,
    grade: data.grade,
    genre: data.genre,
    description: data.description,
    imageUrl,
  });

  // 만든 사람이 입력한 수량만큼 가진다. 판매를 등록하기 전까지 이 수량이 갤러리의 보유량이다.
  await Ownership.create({
    userId,
    cardId: card._id,
    quantity: data.quantity,
  });

  return {
    id: card._id.toString(),
    name: card.name,
    grade: card.grade,
    genre: card.genre,
    description: card.description,
    imageUrl: card.imageUrl,
    quantity: data.quantity,
  };
};

export const assertCardInput = (body: unknown, hasImage: boolean) => {
  // 파일은 zod가 아니라 multer가 받는다. 파일이 없으면 스키마 검사 전에 막는다.
  if (!hasImage) {
    throw new AppError("이미지를 첨부하세요.", 400);
  }

  const parsed = createCardSchema.safeParse(body);

  if (!parsed.success) {
    const quantityIssue = parsed.error.issues.some((issue) =>
      issue.path.includes("quantity")
    );
    const choiceIssue = parsed.error.issues.some(
      (issue) => issue.path.includes("grade") || issue.path.includes("genre")
    );

    // 명세의 실패 문구를 그대로 돌려준다. 화면이 이유를 다시 나누지 않게 한다.
    if (quantityIssue) {
      throw new AppError("수량은 1에서 10까지입니다.", 400);
    }

    if (choiceIssue) {
      throw new AppError("등급과 장르를 선택하세요.", 400);
    }

    throw new AppError("입력값을 확인하세요.", 400);
  }

  return parsed.data;
};
