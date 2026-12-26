import Link from "next/link";
import type { Guideline } from "@/lib/microcms";

export default function GuidelineCard({ item }: { item: Guideline }) {
  const category = item.category?.[0];

  return (
    <Link
      href={`/guideline/${item.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-white transition-shadow hover:shadow-lg"
    >
      {item.cover?.url && (
        <div className="aspect-[16/9] w-full overflow-hidden bg-bg-deep">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${item.cover.url}?w=600&h=340&fit=crop`}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex flex-wrap items-center gap-2">
          {category && (
            <span className="w-fit rounded-full bg-beige px-3 py-1 text-xs font-medium text-main">
              {category}
            </span>
          )}
          {item.company && (
            <span className="text-xs text-black/50">{item.company}</span>
          )}
        </div>
        <h3 className="font-bold leading-snug text-black group-hover:text-main">
          {item.title}
        </h3>
        {item.summary && (
          <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-black/65">
            {item.summary}
          </p>
        )}
      </div>
    </Link>
  );
}
