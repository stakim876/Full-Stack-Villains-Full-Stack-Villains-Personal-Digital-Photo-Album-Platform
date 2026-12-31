import { z } from "zod";

// 요청 본문을 컨트롤러에 넘기기 전에 검사한다.
// 프론트 검증만 믿으면 API를 직접 호출했을 때 잘못된 값이 그대로 들어온다.
export const registerSchema = z.object({
  email: z
    .string()
    .trim()
    .email("올바른 이메일을 입력해 주세요."),

  password: z
    .string()
    .min(8, "비밀번호는 8자 이상이어야 합니다.")
    // bcrypt는 72바이트를 넘는 입력을 잘라서 처리한다.
    // 긴 비밀번호의 뒷부분이 무시되지 않게 최대 길이를 막아 둔다.
    .max(72, "비밀번호가 너무 깁니다."),

  nickname: z
    .string()
    .trim()
    .min(2, "닉네임은 2자 이상이어야 합니다.")
    .max(20, "닉네임은 20자 이하여야 합니다."),
});

export const loginSchema = z.object({
  email: z.string().trim().email("올바른 이메일을 입력해 주세요."),
  // 로그인은 가입 때와 달리 길이 규칙을 다시 보여 주지 않는다.
  // 실패 이유를 자세히 나누면 계정 존재 여부를 추측할 단서가 될 수 있다.
  password: z.string().min(1, "비밀번호를 입력해 주세요."),
});

// 스키마에서 타입을 뽑아 서비스 함수의 입력 타입으로 쓴다.
// 검증 규칙과 TypeScript 타입을 따로 관리하지 않기 위해서다.
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
