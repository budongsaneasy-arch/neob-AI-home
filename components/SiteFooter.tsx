import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 text-sm text-ink-soft sm:flex-row sm:justify-between">
        <div className="space-y-1">
          <p className="font-semibold text-ink">네오비비즈아카데미</p>
          {/* 사업자 정보와 연락처는 확정되면 채웁니다. */}
          <p>사업자 정보 · 연락처: 준비 중</p>
        </div>
        <nav aria-label="하단 메뉴">
          <ul className="flex gap-4">
            <li>
              <Link href="/courses" className="hover:text-brand">
                강의 목록
              </Link>
            </li>
            <li>
              <Link href="/classroom" className="hover:text-brand">
                강의실
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="font-semibold hover:text-brand">
                개인정보처리방침
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <p className="pb-6 text-center text-xs text-ink-soft">
        © 2026 네오비비즈아카데미. All rights reserved.
      </p>
    </footer>
  );
}
