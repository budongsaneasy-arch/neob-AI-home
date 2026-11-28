import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="mb-4 text-3xl font-bold text-ink">
        페이지를 찾을 수 없습니다
      </h1>
      <p className="mb-8 text-ink-soft">
        주소가 바뀌었거나 없는 페이지입니다.
      </p>
      <Link
        href="/"
        className="inline-block rounded-xl bg-brand px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-dark"
      >
        홈으로
      </Link>
    </main>
  );
}
