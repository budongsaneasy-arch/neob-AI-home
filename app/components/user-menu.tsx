import Link from "next/link";
import { connection } from "next/server";
import { auth, signOut } from "@/auth";

export async function UserMenu() {
  // 세션 읽기는 요청 시점에만 하도록 표시합니다(미리 렌더링 중 crypto 경고 방지).
  await connection();
  const session = await auth();

  if (!session?.user) {
    return (
      <Link href="/login" className="rounded-full bg-foreground px-4 py-2 text-sm text-background">
        로그인
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-3 text-sm">
      <Link href="/classroom" className="font-medium hover:underline">
        내 강의실
      </Link>
      <span className="hidden text-zinc-500 sm:inline">{session.user.name}님</span>
      <form
        action={async () => {
          "use server";
          await signOut({ redirectTo: "/" });
        }}
      >
        <button type="submit" className="rounded-full border px-3 py-1.5 hover:bg-black/5 dark:hover:bg-white/10">
          로그아웃
        </button>
      </form>
    </div>
  );
}
