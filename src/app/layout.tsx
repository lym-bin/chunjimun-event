//src/app/layout.tsx
import type { Metadata } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css"; // 필요한 글자 조각만 받는 Pretendard
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "천지문 | 7일 발자국 챌린지",
  description:
    "분명히 다 읽었는데 왜 틀렸을까? 시선으로 놓친 문단을 알려주는 천지문의 7일 챌린지에 참여해 보세요.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
