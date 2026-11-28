import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Kakao from "next-auth/providers/kakao";

// 보호할 경로. 로그인하지 않은 사용자는 /login 으로 이동합니다.
const PROTECTED_PATHS = ["/classroom"];

export const { handlers, auth, signIn, signOut } = NextAuth({
  // 키 값은 환경 변수에서 자동으로 읽습니다.
  // AUTH_SECRET, AUTH_KAKAO_ID/SECRET, AUTH_GOOGLE_ID/SECRET (.env.example 참고)
  providers: [Kakao, Google],
  pages: { signIn: "/login" },
  session: { strategy: "jwt" },
  callbacks: {
    authorized({ auth, request }) {
      const { pathname } = request.nextUrl;
      const isProtected = PROTECTED_PATHS.some(
        (p) => pathname === p || pathname.startsWith(`${p}/`),
      );
      // false 를 돌려주면 pages.signIn(/login)으로 리다이렉트되고 callbackUrl 이 붙습니다.
      return isProtected ? !!auth?.user : true;
    },
    jwt({ token, account }) {
      // 최초 로그인 시 "제공자:계정ID" 형태의 고유 ID를 토큰에 저장합니다.
      // 카카오는 이메일을 받지 못할 수 있어 이메일 대신 계정 ID를 씁니다.
      if (account) {
        token.uid = `${account.provider}:${account.providerAccountId}`;
      }
      return token;
    },
    session({ session, token }) {
      if (token.uid) session.user.id = token.uid as string;
      return session;
    },
  },
});
