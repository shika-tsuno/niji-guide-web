import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllGuidelines } from "@/lib/microcms";
import GuidelineCard from "@/components/GuidelineCard";
import Reveal from "@/components/Reveal";

export async function generateStaticParams() {
  const allGuidelines = await getAllGuidelines();
  return allGuidelines.map((item) => ({ id: item.id }));
}

export default async function GuidelineDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const allGuidelines = await getAllGuidelines();
  const item = allGuidelines.find((g) => g.id === id);
  if (!item) notFound();

  const category = item.category?.[0];
  const related = category
    ? allGuidelines
        .filter((g) => g.id !== item.id && g.category?.includes(category))
        .slice(0, 4)
    : [];

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-16">
      <Reveal>
        <Link href="/guideline" className="text-sm text-main hover:underline">
          ← ガイドライン一覧に戻る
        </Link>
      </Reveal>

      <Reveal delay={80}>
        {item.cover?.url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`${item.cover.url}?w=1000`}
            alt={item.title}
            className="mt-6 w-full rounded-xl border border-border object-cover"
          />
        )}

        {category && (
          <span className="mt-6 inline-block w-fit rounded-full bg-beige px-3 py-1 text-xs font-medium text-main">
            {category}
          </span>
        )}
        <h1 className="mt-3 text-2xl font-bold text-black">{item.title}</h1>

        {item.source ? (
          <a
            href={item.source}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-full bg-main px-6 py-3 text-sm font-bold text-white transition-transform hover:scale-105"
          >
            公式ガイドラインを見る →
          </a>
        ) : (
          <div className="mt-6 rounded-xl border border-border bg-white p-6 text-sm text-black/70">
            現時点で「{item.title}」の公式な二次創作ガイドラインは確認できませんでした。
            二次創作を行う際は、必ずご自身で最新の公式情報をご確認ください。
          </div>
        )}
      </Reveal>

      {related.length > 0 && (
        <Reveal delay={160} className="mt-16">
          <h2 className="mb-6 text-lg font-bold text-black">
            関連するガイドライン（{category}）
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {related.map((r) => (
              <GuidelineCard key={r.id} item={r} />
            ))}
          </div>
        </Reveal>
      )}
    </div>
  );
}
