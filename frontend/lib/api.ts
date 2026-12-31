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
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });
  
  const data = (await response.json().catch(() => ({}))) as T & {
    message?: string;
  };

  if (!response.ok) {
    throw new Error(data.message || "요청에 실패했습니다.");
  }

  return data;
}