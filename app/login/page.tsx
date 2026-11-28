import { Suspense } from "react";
import { signIn } from "@/auth";

export const metadata = { title: "로그인 | 네오비 AI 아카데미" };

// 다른 사이트로 빠져나가지 않도록 경로 부분만 꺼내 씁니다.
function safeCallback(url: string | string[] | undefined) {
  const value = Array.isArray(url) ? url[0] : url;
  if (!value) return "/classroom";
  try {
    const { pathname, search } = new URL(value, "http://local");
    return pathname.startsWith("//") ? "/classroom" : `${pathname}${search}`;
  } catch {
    return "/classroom";
  }
}

async function LoginButtons({ searchParams }: PageProps<"/login">) {
  const { callbackUrl } = await searchParams;
  const redirectTo = safeCallback(callbackUrl);

  return (
    <div className="flex w-full flex-col gap-3">
      <form
        action={async () => {
          "use server";
          await signIn("kakao", { redirectTo });
        }}
      >
        <button type="submit" className="h-12 w-full rounded-lg bg-[#FEE500] font-medium text-black/85">
          카카오로 로그인
        </button>
      </form>
      <form
        action={async () => {
          "use server";
          await signIn("google", { redirectTo });
        }}
      >
        <button type="submit" className="h-12 w-full rounded-lg border border-zinc-300 bg-white font-medium text-zinc-800">
          Google로 로그인
        </button>
      </form>
    </div>
  );
}

export default function LoginPage(props: PageProps<"/login">) {
  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col items-center justify-center gap-6 px-4 py-16">
      <h1 className="text-2xl font-semibold">로그인</h1>
      <p className="text-center text-sm text-zinc-500">로그인하면 내 강의실에서 수강 중인 강의를 볼 수 있습니다.</p>
      <Suspense fallback={<div className="h-28" />}>
        <LoginButtons {...props} />
      </Suspense>
    </main>
  );
}
