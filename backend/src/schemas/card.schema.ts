import { z } from "zod";

// 카드 생성 요청은 JSON이 아니라 multipart다.
// 그래서 quantity가 문자열로 들어오고, coerce가 숫자로 바꾼 뒤 1에서 10인지 본다.
export const createCardSchema = z.object({
  name: z.string().trim().min(1).max(30),
  grade: z.enum(["COMMON", "RARE", "SUPER_RARE", "LEGENDARY"]),
  genre: z.enum(["IDOL", "SPORTS", "ANIME", "ACTOR"]),
  description: z.string().trim().min(1).max(200),
  quantity: z.coerce.number().int().min(1).max(10),
});

// 검증을 통과한 값만 서비스로 넘긴다. 스키마와 입력 타입을 따로 관리하지 않는다.
export type CreateCardInput = z.infer<typeof createCardSchema>;
