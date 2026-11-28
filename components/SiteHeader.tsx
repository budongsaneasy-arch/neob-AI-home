import Link from "next/link";
import { Suspense } from "react";
import { UserMenu } from "@/app/components/user-menu";

const navItems = [
  { href: "/#about", label: "강의 소개" },
  { href: "/courses", label: "강의 목록" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3">
        <Link
          href="/"
          className="shrink-0 whitespace-nowrap text-base font-bold text-brand sm:text-lg"
        >
          네오비 AI 아카데미
        </Link>
        <nav aria-label="주요 메뉴" className="order-last w-full sm:order-none sm:w-auto sm:flex-1">
          <ul className="flex items-center gap-5 whitespace-nowrap text-sm font-medium">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-ink-soft transition-colors hover:text-brand"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {/* 로그인 상태는 요청마다 달라지므로 Suspense 안에서 읽습니다. */}
        <Suspense fallback={<div className="h-9" />}>
          <UserMenu />
        </Suspense>
      </div>
    </header>
  );
}
