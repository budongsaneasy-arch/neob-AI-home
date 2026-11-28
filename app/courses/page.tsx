import type { Metadata } from "next";
import CourseCard from "@/components/CourseCard";
import { courses } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "강의 목록",
};

export default function CoursesPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="mb-2 text-3xl font-bold text-ink">강의 목록</h1>
      <p className="mb-10 text-ink-soft">
        전체 {courses.length}개 강의가 있습니다. 관심 있는 강의를 눌러 자세한
        내용을 확인하세요.
      </p>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <li key={course.slug}>
            <CourseCard course={course} />
          </li>
        ))}
      </ul>
    </main>
  );
}
