import Link from "next/link";
import type { Course } from "@/lib/catalog";

export default function CourseCard({ course }: { course: Course }) {
  return (
    <Link
      href={`/courses/${course.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:border-brand hover:shadow-md"
    >
      <div className="mb-3 flex gap-2 text-xs font-medium">
        <span className="rounded-full bg-brand-soft px-2.5 py-1 text-brand">
          {course.category}
        </span>
        <span className="rounded-full bg-surface px-2.5 py-1 text-ink-soft">
          {course.level}
        </span>
      </div>
      <h3 className="mb-2 text-lg font-bold text-ink group-hover:text-brand">
        {course.title}
      </h3>
      <p className="mb-4 flex-1 text-sm leading-relaxed text-ink-soft">
        {course.summary}
      </p>
      <p className="text-sm text-ink-soft">{course.duration}</p>
    </Link>
  );
}
