import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllGuidelines } from "@/lib/microcms";
import GuidelineCard, {
  getCategoryBadgeStyle,
} from "@/components/GuidelineCard";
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
    <div className="px-4 pt-12 pb-12 sm:px-8 lg:pt-[100px] lg:pr-[50px] lg:pl-[200px]">
      <div className="mx-auto max-w-[1160px] rounded-[40px] bg-white px-6 pb-16 lg:rounded-[60px] lg:px-[70px] lg:pb-[80px]">
        <div className="-mt-6 mb-12 pt-2 text-center lg:-mt-7">
          <p className="text-2xl font-medium tracking-[0.12em] text-main sm:text-[34px]">
            ガイドライン
          </p>
          <p className="font-en mt-1 text-xs font-semibold tracking-[0.15em] text-sub-gold">
            GUIDELINE DETAIL
          </p>
        </div>

        <article className="mx-auto max-w-[740px]">
          <Reveal>
            <Link
              href="/guideline/"
              className="inline-block px-1.5 py-0.5 text-sm font-medium tracking-[0.06em] text-main transition-colors hover:bg-hover"
            >
              ← ガイドライン一覧に戻る
            </Link>
          </Reveal>

          <Reveal delay={60}>
            {item.cover?.url && (
              <div className="mx-auto mt-8 mb-10 max-w-[400px] rounded border border-border bg-bg/40 p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${item.cover.url}?w=1000`}
                  alt={item.title}
                  className="w-full rounded object-cover"
                />
              </div>
            )}

            <div className="mt-8 flex items-center gap-3">
              {item.category?.map((c) => {
                const badge = getCategoryBadgeStyle(c);
                return (
                  <span
                    key={c}
                    className="rounded-[2px] px-2.5 py-0.5 text-xs font-bold tracking-[0.08em]"
                    style={{ backgroundColor: badge.bg, color: badge.text }}
                  >
                    {c}
                  </span>
                );
              })}
              <span className="h-px flex-1 bg-border" />
            </div>

            <h1 className="mt-5 text-2xl font-medium leading-[1.7] tracking-[0.08em] text-main sm:text-[28px]">
              {item.title}
            </h1>

            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-xs tracking-[0.08em] text-main/80">
              {item.company && <span>権利元・企業：{item.company}</span>}
              {formattedLastChecked && (
                <span>最終確認日：{formattedLastChecked}</span>
              )}
            </div>

            <div className="mt-10 border-y border-border py-10 text-[15px] leading-[2] tracking-[0.1em] text-black">
              {item.summary ? (
                <>
                  <h2 className="mb-4 text-sm font-bold tracking-[0.1em] text-main">
                    ガイドラインの要点
                  </h2>
                  <p className="whitespace-pre-wrap">{item.summary}</p>
                </>
              ) : (
                <p>
                  詳細は以下の公式ガイドラインより最新情報をご確認ください。
                </p>
              )}

              <div className="mt-8">
                {item.source ? (
                  <a
                    href={item.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="studio-btn px-7 py-3 text-sm font-bold tracking-[0.08em]"
                  >
                    <span>公式ガイドラインを見る</span>
                    <span className="studio-btn-arrow">▸</span>
                  </a>
                ) : (
                  <div className="rounded border border-border bg-bg p-5 text-sm leading-relaxed text-black/80">
                    公式ガイドラインの直接URLがまだ登録されていないか、包括的な公式ガイドラインが確認できていません。
                    二次創作を行う際は、必ずご自身で最新の公式情報をご確認ください。
                  </div>
                )}
              </div>
            </div>

            <p className="mt-6 rounded bg-beige/75 px-5 py-4 text-xs leading-[1.9] tracking-[0.08em] text-main/85">
              ※当サイトの記載は要点を整理した参考情報です（版元非公認）。ガイドラインは予告なく改定されることがあるため、制作・公開前には必ず公式の最新情報をご確認ください。
            </p>
          </Reveal>

          {related.length > 0 && (
            <Reveal delay={120} className="mt-16">
              <h2 className="mb-6 text-base font-bold tracking-[0.1em] text-main">
                関連するガイドライン（{category}）
              </h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {related.map((r) => (
                  <GuidelineCard key={r.id} item={r} />
                ))}
              </div>
            </Reveal>
          )}
        </article>
      </div>
    </div>
  );
}
