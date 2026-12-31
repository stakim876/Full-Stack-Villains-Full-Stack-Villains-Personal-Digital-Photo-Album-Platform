"use client";

// 입력값과 제출은 브라우저에서만 일어난다. 그래서 이 파일은 클라이언트 컴포넌트다.

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { apiRequest, AuthUser } from "@/lib/api";

const inputClass =
  "h-11 rounded-lg border border-zinc-300 bg-white px-3 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-violet-600 focus:ring-2 focus:ring-violet-100";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nickname, setNickname] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    // 이미 로그인한 사람이 로그인 화면에 오면 홈으로 보낸다.
    // 쿠키가 없으면 401이 나고, 그때는 폼을 그대로 둔다.
    apiRequest<AuthUser>("/api/auth/me")
      .then(() => router.replace("/"))
      .catch(() => undefined);
  }, [router]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setPending(true);

    try {
      // 가입과 로그인은 화면만 다르고, 성공하면 서버가 같은 로그인 쿠키를 심는다.
      const path = mode === "signup" ? "/api/auth/signup" : "/api/auth/login";
      const body = 
        mode === "signup"
          ? { email, password, nickname }
          : { email, password };
          
      await apiRequest<AuthUser>(path, {
        method: "POST",
        body: JSON.stringify(body),
      });
      
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "요청에 실패했습니다.");
    } finally {
      setPending(false);
    }
  };
  
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-zinc-100 px-4 py-12 text-zinc-900">
      <Link href="/" className="mb-6 text-xl font-bold text-violet-700">
        Favorite Photo
      </Link>

      <section className="w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-8 show-sm">
        <h1 className="text-2xl font-bold">
          {mode === "signup" ? "회원가입" : "로그인"}
        </h1>
        <p className="mt-2 text-sm text-zinc-500">
          {mode === "signup"
            ? "가입하면 5,000포인트를 드려요."
            : "내 포토카드를 확인하고 거래해 보세요."}
        </p>

        <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
          <label className="flex flex-col gap-1.5 text-sm font-medium">
            이메일
            <input 
              className={inputClass}
              type="email"
              placeholder="example@email.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />  
          </label>

          <label className="flex flex-col gap-1.5 text-sm font-medium">
            비밀번호
            <input 
              className={inputClass}
              type="password"
              placeholder={mode === "signup" ? "8자 이상" : "비밀번호 입력"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={mode === "signup" ? 8 : 1}
            />  
          </label>

          {mode === "signup" ? (
            <label className="flex flex-col gap-1.5 text-sm font-medium">
              닉네임
              <input 
                className={inputClass}
                placeholder="2자 이상 20자 이하"
                value={nickname}
                onChange={(event) => setNickname(event.target.value)}
                required
                minLength={2}
                maxLength={20}
              />  
            </label>
          ) : null}

          {error ? (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          ) : null}

          {/* 요청이 끝나기 전에 다시 누르면 같은 가입이 두 번 갈 수 있어 버튼을 막는다. */}
          <button
            className="mt-2 h-11 cursor-pointer rounded-lg bg-violet-600 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-default disabled:opacity-60"
            type="submit"
            disabled={pending}
          >
             {pending ? "퍼리 중..." : mode === "signup" ? "가입하기" : "로그인"}
          </button>  
        </form>

        <p className="mt-6 text-center text-sm text-zinc-500">
          {mode === "signup" ? "이미 계정이 있나요? " : "아직 계정이 없나요? "}
          <Link 
            className="font-semibold text-violet-700 hover:underline"
            href={mode === "signup" ? "/login" : "/signup"}
          >
            {mode === "signup" ? "로그인" : "회원가입"} 
          </Link>  
        </p>
      </section>
    </main>
  );
}  