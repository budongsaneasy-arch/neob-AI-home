// 보호 경로 접근 시 로그인 여부를 먼저 확인합니다. (Next.js 16: middleware → proxy)
export { auth as proxy } from "@/auth";

export const config = {
  matcher: ["/classroom/:path*"],
};
