"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Guideline } from "@/lib/microcms";
import GuidelineCard, {
  getCategoryBadgeStyle,
} from "@/components/GuidelineCard";
import Reveal from "@/components/Reveal";

function normalizeText(value: string): string {
  return value
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\u30a1-\u30f6]/g, (char) =>
      String.fromCharCode(char.charCodeAt(0) - 0x60),
    )
    .replace(/\s+/g, "");
}

export default function GuidelineExplorer({
  items,
  categories,
}: {
  items: Guideline[];
  categories: readonly string[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const initialCategory = searchParams.get("category") ?? "";

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  const availableCategories = useMemo(() => {
    const found = new Set<string>(categories);
    for (const item of items) {
      for (const c of item.category ?? []) {
        found.add(c);
      }
    }
    return Array.from(found);
  }, [categories, items]);

  const filtered = useMemo(() => {
    const normalizedQuery = normalizeText(query);

    return items.filter((item) => {
      if (selectedCategory && !item.category?.includes(selectedCategory)) {
        return false;
      }
      if (!normalizedQuery) return true;

      const haystack = normalizeText(
        [
          item.title,
          item.company ?? "",
          item.aliases ?? "",
          ...(item.category ?? []),
        ].join(" "),
      );
      return haystack.includes(normalizedQuery);
    });
  }, [items, query, selectedCategory]);

  const updateUrl = (nextQuery: string, nextCategory: string) => {
    const params = new URLSearchParams();
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    if (nextCategory) params.set("category", nextCategory);
    const qs = params.toString();
    router.replace(qs ? `/guideline/?${qs}` : "/guideline/", { scroll: false });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    updateUrl(query, selectedCategory);
  };

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
    updateUrl(query, category);
  };

  return (
    <>
      {/* Search bar */}
      <form
        onSubmit={handleSubmit}
        className="mx-auto flex w-full max-w-[540px] flex-row items-stretch"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="作品名・企業名・略称で検索"
          className="h-[48px] flex-1 border border-r-0 border-[#eeeeee] bg-white px-4 text-sm text-[#333333] outline-none placeholder:text-[#aeaeae] focus:border-main"
        />
        <button
          type="submit"
          className="h-[48px] w-[96px] shrink-0 bg-main text-sm font-bold tracking-[0.08em] text-white transition-opacity hover:opacity-90"
        >
          さがす
        </button>
      </form>

      {/* Studio-style category tags (border-radius: 2px) */}
      <div className="mx-auto mt-6 flex max-w-[780px] flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={() => handleCategoryClick("")}
          className={`font-en rounded-[2px] px-3 py-1 text-xs font-bold tracking-[0.1em] transition-opacity ${
            !selectedCategory
              ? "bg-main text-white"
              : "bg-beige text-main hover:opacity-80"
          }`}
        >
          ALL
        </button>
        {availableCategories.map((c) => {
          const badge = getCategoryBadgeStyle(c);
          const active = selectedCategory === c;
          return (
            <button
              key={c}
              type="button"
              onClick={() => handleCategoryClick(c)}
              className={`rounded-[2px] px-2.5 py-1 text-xs font-bold tracking-[0.08em] transition-all ${
                active ? "ring-2 ring-main ring-offset-2" : "opacity-85 hover:opacity-100"
              }`}
              style={{ backgroundColor: badge.bg, color: badge.text }}
            >
              {c}
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-center text-xs tracking-[0.1em] text-main/70">
        {filtered.length} 件のガイドライン
        {filtered.length !== items.length ? `（全 ${items.length} 件中）` : ""}
      </p>

      {/* Studio-style 2-column grid */}
      <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2">
        {filtered.map((item, i) => (
          <Reveal key={item.id} delay={(i % 6) * 40}>
            <GuidelineCard item={item} />
          </Reveal>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-16 text-center text-sm text-black/50">
          該当するガイドラインが見つかりませんでした。
        </p>
      )}
    </>
  );
}
