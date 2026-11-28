import Link from "next/link";
import CourseCard from "@/components/CourseCard";
import { courses } from "@/lib/catalog";

const features = [
  {
    title: "실무 중심",
    body: "이론보다 바로 써먹는 예제로 배웁니다. 강의를 들은 날부터 업무에 적용할 수 있습니다.",
  },
  {
    title: "단계별 과정",
    body: "입문부터 실전까지 수준별로 나눠 내게 맞는 강의부터 시작할 수 있습니다.",
  },
  {
    title: "언제든 다시 보기",
    body: "강의실에서 수강 중인 강의를 원하는 시간에 반복해서 볼 수 있습니다.",
  },
];

export default function Home() {
  return (
    <main>
      <section className="bg-gradient-to-b from-brand-soft to-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:py-28">
          <p className="mb-4 text-sm font-semibold text-brand">
            네오비 AI 아카데미
          </p>
          <h1 className="mb-6 text-3xl font-bold leading-tight text-ink sm:text-5xl">
            일하는 방식을 바꾸는
            <br />
            생성형 AI 강의
          </h1>
          <p className="mb-10 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
            처음 AI를 접하는 분부터 업무 자동화를 고민하는 분까지, 필요한 만큼
            배우고 바로 활용하세요.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/courses"
              className="rounded-xl bg-brand px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              강의 둘러보기
            </Link>
            <Link
              href="/classroom"
              className="rounded-xl border border-line bg-white px-6 py-3 font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
            >
              내 강의실
            </Link>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16">
        <h2 className="mb-2 text-2xl font-bold text-ink">강의 소개</h2>
        <p className="mb-10 text-ink-soft">
          네오비 AI 아카데미는 이런 점을 중요하게 생각합니다.
        </p>
        <ul className="grid gap-6 sm:grid-cols-3">
          {features.map((feature) => (
            <li
              key={feature.title}
              className="rounded-2xl border border-line bg-surface p-6"
            >
              <h3 className="mb-2 text-lg font-bold text-ink">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-ink-soft">
                {feature.body}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="mb-2 text-2xl font-bold text-ink">추천 강의</h2>
            <p className="text-ink-soft">지금 수강할 수 있는 강의입니다.</p>
          </div>
          <Link
            href="/courses"
            className="shrink-0 text-sm font-semibold text-brand hover:underline"
          >
            전체 보기
          </Link>
        </div>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.slice(0, 3).map((course) => (
            <li key={course.slug}>
              <CourseCard course={course} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
