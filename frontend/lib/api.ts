const API_URL = "http://localhost:4000";

export type AuthUser = {
  id: string;
  email: string;
  nickname: string;
  points: number;
};

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    // 로그인 쿠키는 다른 포트의 API로 자동 전송되지 않는다.
    // credentials include가 있어야 브라우저가 httpOnly 쿠키를 함께 보낸다.
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  // 실패 응답도 JSON일 수 있다. 본문이 비어 있으면 빈 객체로 두고, 아래 상태 코드로 판단한다.
  const data = (await response.json().catch(() => ({}))) as T & {
    message?: string;
  };

  if (!response.ok) {
    // 서버가 준 문구를 그대로 보여 준다. 화면에서 실패 이유를 다시 나누지 않는다.
    throw new Error(data.message || "요청에 실패했습니다.");
  }

  return data;
}
