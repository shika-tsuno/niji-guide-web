"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Guideline } from "@/lib/microcms";
import GuidelineCard from "@/components/GuidelineCard";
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
      <Reveal>
        <h1 className="text-2xl font-bold text-black">ガイドライン一覧</h1>
        <p className="mt-2 text-sm text-black/60">
          {filtered.length} 件のガイドライン
          {filtered.length !== items.length ? `（全 ${items.length} 件中）` : ""}
        </p>
      </Reveal>

      <Reveal delay={80}>
        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-4 sm:flex-row"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="作品名・企業名で検索"
            className="flex-1 rounded-full border border-border bg-white px-5 py-3 text-sm outline-none focus:border-main"
          />
          <button
            type="submit"
            className="rounded-full bg-main px-6 py-3 text-sm font-bold text-white"
          >
            検索
          </button>
        </form>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleCategoryClick("")}
            className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
              !selectedCategory
                ? "border-main bg-main text-white"
                : "border-border bg-white text-black/70 hover:bg-hover"
            }`}
          >
            すべて
          </button>
          {availableCategories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => handleCategoryClick(c)}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                selectedCategory === c
                  ? "border-main bg-main text-white"
                  : "border-border bg-white text-black/70 hover:bg-hover"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
        {filtered.map((item, i) => (
          <Reveal key={item.id} delay={(i % 6) * 60}>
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
