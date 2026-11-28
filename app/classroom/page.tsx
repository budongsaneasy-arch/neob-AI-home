import { Suspense } from "react";
import { requireUser } from "@/lib/dal";
import { getMyCourses } from "@/lib/courses";

export const metadata = { title: "내 강의실 | 네오비 AI 아카데미" };

async function Classroom() {
  const user = await requireUser("/classroom");
  const courses = await getMyCourses(user.id);

  return (
    <>
      <h1 className="text-2xl font-semibold">{user.name}님의 강의실</h1>
      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-medium">수강 중인 강의</h2>
        {courses.length === 0 ? (
          <p className="text-zinc-500">아직 수강 중인 강의가 없습니다.</p>
        ) : (
          <ul className="flex flex-col gap-3">
            {courses.map((c) => (
              <li key={c.id} className="rounded-lg border p-4">
                <p className="font-medium">{c.title}</p>
                <div className="mt-2 h-2 w-full rounded bg-zinc-200 dark:bg-zinc-800">
                  <div className="h-2 rounded bg-foreground" style={{ width: `${c.progress}%` }} />
                </div>
                <p className="mt-1 text-sm text-zinc-500">진도 {c.progress}%</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

export default function ClassroomPage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-4 py-12">
      <Suspense fallback={<p className="text-zinc-500">강의실을 불러오는 중…</p>}>
        <Classroom />
      </Suspense>
    </main>
  );
}
