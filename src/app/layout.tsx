import type { Metadata } from "next";
import { Zen_Kaku_Gothic_New } from "next/font/google";
import Link from "next/link";
import Header from "@/components/Header";
import "./globals.css";

const zenKaku = Zen_Kaku_Gothic_New({
  variable: "--font-zen-kaku",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

export const metadata: Metadata = {
  title: "二次創作ガイドライン.com",
  description:
    "二次創作するなら、まず検索。各出版社・ゲーム会社・事務所が公開している二次創作ガイドラインを横断して探せる「ガイドラインの図書館」です。",
  openGraph: {
    title: "二次創作ガイドライン.com",
    description:
      "二次創作するなら、まず検索。各出版社・ゲーム会社・事務所が公開している二次創作ガイドラインを横断して探せる「ガイドラインの図書館」です。",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className={`${zenKaku.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-border bg-beige">
          <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-10 text-sm text-black/70">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link href="/" className="text-base font-bold text-main">
                二次創作ガイドライン<span className="text-sub-gold">.com</span>
              </Link>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium">
                <Link href="/guideline/" className="hover:text-main">
                  ガイドライン一覧
                </Link>
                <Link href="/about/" className="hover:text-main">
                  About
                </Link>
                <Link href="/faq/" className="hover:text-main">
                  FAQ
                </Link>
                <Link href="/privacy-policy/" className="hover:text-main">
                  プライバシーポリシー
                </Link>
                <Link href="/contact/" className="hover:text-main">
                  お問い合わせ
                </Link>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-black/55">
              ※当サイトは各権利元の公式ガイドラインへの導線を整理した非公認のまとめサイトです。最新の正確な内容は必ず各公式サイトをご確認ください。
            </p>
            <p className="text-xs text-black/55">
              © 2026 Tsuno Shikano / 二次創作ガイドライン.com
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
