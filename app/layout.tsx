import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: "RPG Frontend",
  description: "Next.js 수련 프로젝트",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 px-6 py-8 max-w-3xl mx-auto">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
