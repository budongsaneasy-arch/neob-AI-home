import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "네오비 AI 아카데미",
    template: "%s | 네오비 AI 아카데미",
  },
  description: "실무에 바로 쓰는 생성형 AI 강의, 네오비 AI 아카데미",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        {/* 각 페이지가 자기 <main>을 가집니다. */}
        <div className="flex flex-1 flex-col">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
