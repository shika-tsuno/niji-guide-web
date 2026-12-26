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
      className="mx-auto mt-8 flex w-full max-w-xl flex-col gap-3 sm:flex-row"
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="作品名・企業名・略称で検索（例：原神、ブルアカ、集英社）"
        aria-label="作品名・企業名で検索"
        className="flex-1 rounded-full bg-white px-5 py-3.5 text-sm text-black shadow-sm outline-none ring-2 ring-transparent focus:ring-sub-gold"
      />
      <button
        type="submit"
        className="rounded-full bg-sub-gold px-8 py-3.5 text-sm font-bold text-white shadow-sm transition-transform hover:scale-105"
      >
        さがす
      </button>
    </form>
  );
}
