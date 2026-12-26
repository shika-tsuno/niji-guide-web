"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/", label: "TOP" },
  { href: "/guideline/", label: "GUIDELINE" },
  { href: "/about/", label: "ABOUT US" },
  { href: "/faq/", label: "FAQ" },
  { href: "/contact/", label: "CONTACT" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || "/";

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href.replace(/\/$/, ""));
  };

  return (
    <>
      {/* Desktop: Studio-style left fixed sidebar */}
      <header className="fixed top-[26px] left-[36px] z-40 hidden flex-col items-start lg:flex">
        <Link
          href="/"
          className="mb-[48px] -ml-1 text-[1.15rem] font-medium leading-none tracking-[0.04em] text-main"
        >
          二次創作ガイドライン.com
        </Link>

        <nav className="flex flex-col items-start gap-6">
          {NAV_LINKS.map((l) => {
            const active = isActive(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`font-en px-1.5 py-0.5 text-[17px] font-semibold leading-[1.4] tracking-[0.1em] text-main transition-colors hover:bg-hover ${
                  active ? "bg-hover" : ""
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
      </header>

      {/* Mobile / Tablet: solid white header (fixes Studio overlap bug) */}
      <header className="fixed top-0 right-0 left-0 z-50 border-b border-border bg-white/95 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between px-4 py-3.5">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="text-base font-medium tracking-[0.04em] text-main"
          >
            二次創作ガイドライン.com
          </Link>

          <button
            type="button"
            aria-label={open ? "メニューを閉じる" : "メニューを開く"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded border border-border bg-white text-main"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>

        {open && (
          <nav className="border-t border-border bg-white px-5 py-4">
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((l) => {
                const active = isActive(l.href);
                return (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className={`font-en inline-block px-2 py-1 text-base font-semibold tracking-[0.1em] text-main ${
                        active ? "bg-hover" : "hover:bg-hover"
                      }`}
                    >
                      {l.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
