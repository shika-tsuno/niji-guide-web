import Link from "next/link";
import type { Guideline } from "@/lib/microcms";

export function getCategoryBadgeStyle(category?: string): {
  bg: string;
  text: string;
} {
  switch (category) {
    case "雑誌":
      return { bg: "#dc2626", text: "#ffffff" };
    case "出版社":
      return { bg: "#ff6b00", text: "#ffffff" };
    case "アニメ":
      return { bg: "#16a34a", text: "#ffffff" };
    case "マンガ":
      return { bg: "#128800", text: "#ffffff" };
    case "VTuber":
    case "Vtuber":
      return { bg: "#06b6d4", text: "#ffffff" };
    case "ゲーム":
      return { bg: "#dd23ab", text: "#ffffff" };
    default:
      return { bg: "#f6f1e9", text: "#1250a8" };
  }
}

export default function GuidelineCard({ item }: { item: Guideline }) {
  const category = item.category?.[0];
  const badge = getCategoryBadgeStyle(category);

  return (
    <Link
      href={`/guideline/${item.id}/`}
      className="group flex h-full flex-col bg-white p-4 pb-8 transition-opacity hover:opacity-90"
      style={{ borderBottom: "1px solid #ededed" }}
    >
      {item.cover?.url && (
        <div className="mb-5 aspect-[16/9] w-full overflow-hidden bg-bg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${item.cover.url}?w=600&h=340&fit=crop`}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col">
        <h3 className="text-xl font-bold leading-snug text-[#333333] transition-colors group-hover:text-main md:text-2xl">
          {item.title}
        </h3>

        {item.company && (
          <p className="mt-1.5 text-xs tracking-[0.06em] text-main/75">
            {item.company}
          </p>
        )}

        {item.summary && (
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#888888]">
            {item.summary}
          </p>
        )}

        <div className="mt-auto flex items-center gap-3 pt-5">
          {category && (
            <span
              className="font-en shrink-0 rounded-[2px] px-2 py-0.5 text-xs font-bold tracking-[0.08em]"
              style={{ backgroundColor: badge.bg, color: badge.text }}
            >
              {category}
            </span>
          )}
          <span className="h-px flex-1 bg-border" />
        </div>
      </div>
    </Link>
  );
}
