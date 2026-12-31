"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { apiRequest, AuthUser } from "@/lib/api";

// 상단은 모든 화면에 붙는다. 로그인 여부에 따라 메뉴가 달라진다.
export default function Header() {
  const patheme = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    // 주소가 바뀔 때마다 다시 확인한다.
    // 로그인 직후 홈으로 이동해도 상단이 이전의 로그아웃 상태로 남지 않게 하려는 것이다.
    apiRequest<AuthUser>("/api/auth/me")
      .then(setUser)
      .catch(() => setUser(null));
  }, [patheme]);

  const logout = async () => {
    // 쿠키는 JavaScript가 지울 수 없다. 서버에 로그아웃을 요청해야 다음 요청에서 로그인 상태가 풀린다.
    await apiRequest("/api/auth/logout", { method: "POST" });
    setUser(null);
    router.push("/login");
  };

  return (
    <header className="border-b border-zinc-200 bg-white text-zinc-900">
      <div className="mx-auto flex max-w-5xl flex-wrap items-senter justify-between gap-3 px-4 py-3">
        <Link href="/" className="text-lg font-bold text-violet-700">
          Favorite Photo
        </Link>

        {user ? (
          <nav className="flex flex-wrap items-center gap-4 text-sm font-medium">
            <Link href="/" className="hover:text-violet-700">
              마켓
            </Link>
            <Link href="/gallery" className="hover:text-violet-700">
              갤러리
            </Link>
            <Link href="/sales" className="hover:text-violet-700">
              나의 판매
            </Link>
            {/* 포인트와 닉네임은 /api/auth/me가 준 값이다. 화면에서 따로 저장해 두지 않는다. */}
            <span className="text-zinc-500">
              {user.points.toLocaleString()} P
            </span>
            <span>{user.nickname}</span>
            <button
              type="button"
              onClick={logout}
              className="cursor-pointer text-zinc-500 hover:text-violet-700"
            >
              로그아웃
            </button>
          </nav>
        ) : (
          <nav className="flex items-center gap-3 text-sm font-medium">
            <Link href="/login" className="hover:text-violet-700">
              로그인
            </Link>
            <Link
              href="/signup"
              className="rounded-lg bg-violet-600 px-3 py-2 text-white hover:bg-violet-700"
            >
              회원가입
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
