import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllGuidelines } from "@/lib/microcms";
import GuidelineCard from "@/components/GuidelineCard";
import Reveal from "@/components/Reveal";

function formatDate(dateString?: string): string | null {
  if (!dateString) return null;
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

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
  const formattedLastChecked = formatDate(item.lastCheckedAt);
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

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {item.category?.map((c) => (
            <span
              key={c}
              className="inline-block w-fit rounded-full bg-beige px-3 py-1 text-xs font-medium text-main"
            >
              {c}
            </span>
          ))}
          {formattedLastChecked && (
            <span className="text-xs text-black/50">
              最終確認日：{formattedLastChecked}
            </span>
          )}
        </div>

        <h1 className="mt-3 text-2xl font-bold text-black">{item.title}</h1>
        {item.company && (
          <p className="mt-1 text-sm text-black/60">
            権利元・企業：{item.company}
          </p>
        )}

        {item.summary && (
          <div className="mt-6 rounded-xl border border-border bg-white p-6">
            <h2 className="text-sm font-bold text-main">ガイドラインの要点</h2>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-black/80">
              {item.summary}
            </p>
          </div>
        )}

        <div className="mt-6">
          {item.source ? (
            <a
              href={item.source}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-main px-6 py-3 text-sm font-bold text-white transition-transform hover:scale-105"
            >
              公式ガイドラインを見る →
            </a>
          ) : (
            <div className="rounded-xl border border-border bg-white p-6 text-sm text-black/70">
              公式ガイドラインの直接URLがまだ登録されていないか、包括的な公式ガイドラインが確認できていません。
              二次創作を行う際は、必ずご自身で最新の公式情報をご確認ください。
            </div>
          )}
        </div>

        <p className="mt-6 rounded-lg bg-beige/70 px-4 py-3 text-xs leading-relaxed text-black/70">
          ※当サイトの記載は要点を整理した参考情報です（版元非公認）。ガイドラインは予告なく改定されることがあるため、制作・公開前には必ず公式の最新情報をご確認ください。
        </p>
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
