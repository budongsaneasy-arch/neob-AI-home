import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import Link from "next/link";
import { UserMenu } from "./components/user-menu";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "네오비 AI 아카데미",
  description: "네오비비즈아카데미 AI 강의",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="flex items-center justify-between border-b px-4 py-3">
          <Link href="/" className="font-semibold">
            네오비 AI 아카데미
          </Link>
          {/* 로그인 상태는 요청마다 달라지므로 Suspense 안에서 읽습니다. */}
          <Suspense fallback={<div className="h-9" />}>
            <UserMenu />
          </Suspense>
        </header>
        {children}
      </body>
    </html>
  );
}
