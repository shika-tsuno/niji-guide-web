"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function HeroSearchForm() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(
      trimmed ? `/guideline/?q=${encodeURIComponent(trimmed)}` : "/guideline/",
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-[500px] flex-row items-stretch"
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search"
        aria-label="作品名・企業名で検索"
        className="font-en h-[50px] flex-1 border border-r-0 border-[#eeeeee] bg-white px-4 text-base text-[#333333] outline-none placeholder:text-[#aeaeae] focus:border-main"
      />
      <button
        type="submit"
        className="h-[50px] w-[100px] shrink-0 bg-main text-[15px] font-bold tracking-[0.08em] text-white transition-opacity hover:opacity-90"
      >
        さがす
      </button>
    </form>
  );
}
