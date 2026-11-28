import Link from "next/link";
import { auth, signOut } from "@/auth";

export async function UserMenu() {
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
      <span className="text-zinc-500">{session.user.name}님</span>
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
