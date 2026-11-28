import "server-only";
import { redirect } from "next/navigation";
import { auth } from "@/auth";

export type CurrentUser = {
  id: string;
  name: string;
  image?: string | null;
};

/** 현재 로그인한 사용자를 돌려주고, 없으면 /login 으로 보냅니다. */
export async function requireUser(callbackUrl = "/classroom"): Promise<CurrentUser> {
  const session = await auth();
  if (!session?.user?.id) {
    redirect(`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`);
  }
  return {
    id: session.user.id,
    name: session.user.name ?? "수강생",
    image: session.user.image,
  };
}
