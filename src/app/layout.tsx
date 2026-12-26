import type { Metadata } from "next";
import { Raleway, Zen_Kaku_Gothic_New } from "next/font/google";
import Link from "next/link";
import Header from "@/components/Header";
import "./globals.css";

const zenKaku = Zen_Kaku_Gothic_New({
  variable: "--font-zen-kaku",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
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

const FOOTER_LINKS = [
  { href: "/guideline/", label: "GUIDELINE" },
  { href: "/about/", label: "ABOUT US" },
  { href: "/faq/", label: "FAQ" },
  { href: "/contact/", label: "CONTACT" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ja"
      className={`${zenKaku.variable} ${raleway.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col overflow-x-hidden">
        {/* Studio-style fixed beige backdrop panel */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 pl-0 lg:pl-[230px]"
        >
          <div className="ml-auto h-[82%] w-full rounded-bl-[40px] bg-beige lg:w-[95%]" />
        </div>

        <Header />

        <main className="flex-1 pt-16 lg:pt-0">{children}</main>

        <footer className="relative z-10 mt-16 bg-bg-deep px-6 py-12 text-center text-main">
          <div className="mx-auto flex max-w-4xl flex-col items-center">
            <nav className="mb-10 flex flex-wrap justify-center gap-x-6 gap-y-2">
              {FOOTER_LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="font-en px-1.5 py-0.5 text-sm font-semibold tracking-[0.1em] transition-colors hover:bg-hover"
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            <Link
              href="/"
              className="mb-5 text-xl font-medium tracking-[0.08em] text-main md:text-2xl"
            >
              二次創作ガイドライン.com
            </Link>

            <div className="flex flex-wrap items-center justify-center gap-5 text-[11px] tracking-[0.08em] text-main/85">
              <Link
                href="/privacy-policy/"
                className="font-en px-1 py-0.5 hover:bg-hover"
              >
                PRIVACY POLICY
              </Link>
              <span className="font-en">©2026 Tsuno Shikano</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
