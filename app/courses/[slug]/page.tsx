import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { courses, getCourse, totalMinutes } from "@/lib/catalog";

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return {};
  return { title: course.title, description: course.summary };
}

export default async function CourseDetailPage({
  params,
}: PageProps<"/courses/[slug]">) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  const info = [
    { label: "난이도", value: course.level },
    { label: "기간", value: course.duration },
    { label: "총 학습 시간", value: `${totalMinutes(course)}분` },
    { label: "수강 방식", value: course.format },
    { label: "수강료", value: course.price },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-14">
      <nav aria-label="현재 위치" className="mb-6 text-sm text-ink-soft">
        <Link href="/courses" className="hover:text-brand">
          강의 목록
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink">{course.title}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
        <div>
          <span className="mb-3 inline-block rounded-full bg-brand-soft px-2.5 py-1 text-xs font-medium text-brand">
            {course.category}
          </span>
          <h1 className="mb-4 text-3xl font-bold leading-tight text-ink">
            {course.title}
          </h1>
          <p className="mb-12 text-lg leading-relaxed text-ink-soft">
            {course.summary}
          </p>

          <section className="mb-12">
            <h2 className="mb-4 text-xl font-bold text-ink">
              이런 분께 추천합니다
            </h2>
            <ul className="list-disc space-y-2 pl-5 text-ink-soft">
              {course.audience.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-xl font-bold text-ink">배우는 내용</h2>
            <ul className="space-y-2 text-ink-soft">
              {course.outcomes.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden className="text-brand">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-ink">커리큘럼</h2>
            <div className="space-y-4">
              {course.curriculum.map((chapter) => (
                <div
                  key={chapter.chapter}
                  className="overflow-hidden rounded-2xl border border-line"
                >
                  <h3 className="bg-surface px-5 py-3 font-semibold text-ink">
                    {chapter.chapter}
                  </h3>
                  <ul className="divide-y divide-line">
                    {chapter.lessons.map((lesson) => (
                      <li
                        key={lesson.title}
                        className="flex justify-between gap-4 px-5 py-3 text-sm"
                      >
                        <span className="text-ink">{lesson.title}</span>
                        <span className="shrink-0 text-ink-soft">
                          {lesson.minutes}분
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="h-fit rounded-2xl border border-line bg-white p-6 lg:sticky lg:top-24">
          <h2 className="mb-4 font-bold text-ink">수강 안내</h2>
          <dl className="mb-6 space-y-3 text-sm">
            {info.map((row) => (
              <div key={row.label} className="flex justify-between gap-4">
                <dt className="text-ink-soft">{row.label}</dt>
                <dd className="text-right font-medium text-ink">{row.value}</dd>
              </div>
            ))}
          </dl>
          {/* 결제·수강 신청 기능이 생기면 이 버튼을 연결합니다. */}
          <button
            type="button"
            disabled
            className="w-full cursor-not-allowed rounded-xl bg-brand/60 px-6 py-3 font-semibold text-white"
          >
            수강 신청 준비 중
          </button>
          <Link
            href="/classroom"
            className="mt-3 block text-center text-sm font-semibold text-brand hover:underline"
          >
            강의실로 이동
          </Link>
        </aside>
      </div>
    </main>
  );
}
