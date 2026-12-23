import Link from "next/link";
import type { Guideline } from "@/lib/microcms";

export default function GuidelineCard({ item }: { item: Guideline }) {
  const category = item.category?.[0];

  return (
    <Link
      href={`/guideline/${item.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-white transition-shadow hover:shadow-lg"
    >
      <div className="aspect-[16/9] w-full overflow-hidden bg-bg-deep">
        {item.cover?.url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`${item.cover.url}?w=600&h=340&fit=crop`}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-black/30">
            No Image
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        {category && (
          <span className="w-fit rounded-full bg-beige px-3 py-1 text-xs font-medium text-main">
            {category}
          </span>
        )}
        <h3 className="font-bold leading-snug text-black group-hover:text-main">
          {item.title}
        </h3>
      </div>
    </Link>
  );
}
