"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { apiRequest, AuthUser } from "@/lib/api";

export default function Home() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // ready가 없으면 확인이 끝나기 전에 로그아웃 화면이 잠깐 보인다.
    apiRequest<AuthUser>("/api/auth/me")
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setReady(true));
  }, []);

  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-zinc-100 px-4 py-12 text-zinc-900">
      <p className="text-xl font-bold text-violet-700">Favorite Photo</p>
      <section className="mt-6 w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-8 text-center">
        {!ready ? (
          <p className="text-sm text-zinc-500">불러오는 중...</p>
        ) : user ? (
          <>
            <h1 className="text-2xl font-bold">{user.nickname}님, 안녕하세요</h1>
            <p className="mt-2 text-sm text-zinc-500">
              보유 포인트 {user.points.toLocaleString()}
            </p>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-bold">포토카드를 모아 보세요</h1>
            <p className="mt-2 text-sm text-zinc-500">
              로그인하면 카드를 만들고 거래할 수 있어요.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Link
                href="/login"
                className="flex h-11 items-center justify-center rounded-lg bg-violet-600 text-sm font-semibold text-white hover:bg-violet-700"
              >
                로그인
              </Link>
              <Link
                href="/signup"
                className="flex h-11 items-center justify-center rounded-lg border border-zinc-300 text-sm font-semibold text-zinc-900 hover:bg-zinc-50"
              >
                회원가입
              </Link>
            </div>
          </>
        )}
      </section>
    </main>
  );
}