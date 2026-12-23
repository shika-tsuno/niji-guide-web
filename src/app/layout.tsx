import type { Metadata } from "next";
import { Zen_Kaku_Gothic_New } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const zenKaku = Zen_Kaku_Gothic_New({
  variable: "--font-zen-kaku",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

export const metadata: Metadata = {
  title: "二次創作ガイドライン.com",
  description:
    "同人誌も、コスプレも、二次創作をするなら二次創作ガイドライン.comへ。各作品のガイドライン置き場です。",
  openGraph: {
    title: "二次創作ガイドライン.com",
    description:
      "同人誌も、コスプレも、二次創作をするなら二次創作ガイドライン.comへ。各作品のガイドライン置き場です。",
    type: "website",
  },
};

const NAV_LINKS = [
  { href: "/guideline", label: "ガイドライン一覧" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "お問い合わせ" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className={`${zenKaku.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <header className="sticky top-0 z-40 border-b border-border bg-white/90 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
            <Link href="/" className="text-lg font-bold text-main">
              二次創作ガイドライン<span className="text-sub-gold">.com</span>
            </Link>
            <nav className="hidden gap-6 text-sm font-medium text-black md:flex">
              {NAV_LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="transition-colors hover:text-main"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-border bg-beige">
          <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-8 text-sm text-black/70">
            <div className="flex flex-wrap gap-4">
              <Link href="/privacy-policy" className="hover:text-main">
                プライバシーポリシー
              </Link>
              <Link href="/contact" className="hover:text-main">
                お問い合わせ
              </Link>
            </div>
            <p>© 二次創作ガイドライン.com</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
