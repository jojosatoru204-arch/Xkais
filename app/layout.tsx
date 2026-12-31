import type { Metadata } from "next";
import Link from "next/link";
import { Space_Grotesk, IBM_Plex_Sans } from "next/font/google";
import Header from "@/components/Header";
import "./globals.css";
const head = Space_Grotesk({ subsets: ["latin","vietnamese"], variable: "--head" });
const body = IBM_Plex_Sans({ subsets: ["latin","vietnamese"], weight: ["400","600"], variable: "--body" });
export const metadata: Metadata = { title: { default: "XKAIS: One Platform. Infinite Intelligence.", template: "%s | XKAIS" }, description: "Nền tảng AI hợp nhất, đang trong giai đoạn demo." };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${head.variable} ${body.variable}`}><body>
      <Header />
      <main className="wrap py-12">{children}</main>
      <footer className="wrap mute flex flex-wrap gap-4 border-t border-(--line) py-8 text-sm">
        <span>XKAIS, bản demo</span><Link href="/terms">Điều khoản</Link><Link href="/privacy">Quyền riêng tư</Link><Link href="/docs">Tài liệu</Link>
      </footer>
    </body></html>
  );
}