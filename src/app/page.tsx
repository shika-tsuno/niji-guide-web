import Link from "next/link";
import { CATEGORIES, getAllGuidelines } from "@/lib/microcms";
import GuidelineCard from "@/components/GuidelineCard";
import HeroSearchForm from "@/components/HeroSearchForm";
import Reveal from "@/components/Reveal";

export default async function Home() {
  const allGuidelines = await getAllGuidelines();
  const contents = allGuidelines.slice(0, 8);

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="bg-gradient-to-b from-main to-[#0d3d86] px-4 py-20 text-center text-white md:py-24">
        <Reveal>
          <p className="text-xs font-medium tracking-[0.25em] text-sub-gold md:text-sm">
            SECONDARY CREATION GUIDELINE DIRECTORY
          </p>
          <h1 className="mx-auto mt-4 max-w-2xl text-3xl font-black leading-snug md:text-5xl md:leading-tight">
            二次創作するなら
            <br />
            まず検索。
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-white/85">
            イラスト・同人誌・コスプレ・ゲーム実況など、各出版社や企業が公開している二次創作ガイドラインを探せる「ガイドラインの図書館」です。
          </p>
        </Reveal>

        <Reveal delay={120}>
          <HeroSearchForm />
          <div className="mx-auto mt-6 flex max-w-xl flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((c) => (
              <Link
                key={c}
                href={`/guideline/?category=${encodeURIComponent(c)}`}
                className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-medium text-white transition-colors hover:bg-white/20"
              >
                {c}
              </Link>
            ))}
          </div>
          <p className="mt-5 text-xs text-white/65">
            現在 {allGuidelines.length} 件掲載中（版元非公認・随時追加）
          </p>
        </Reveal>
      </section>

      {/* PURPOSE */}
      <section className="mx-auto w-full max-w-4xl px-4 pt-16 pb-8">
        <Reveal>
          <div className="rounded-2xl border border-border bg-white p-7 shadow-xs md:p-12">
            <div className="border-l-4 border-main pl-4">
              <p className="text-xs font-bold tracking-[0.2em] text-sub-gold">
                PURPOSE
              </p>
              <p className="mt-1 text-xs text-black/60">
                このサイトへの思いと目的
              </p>
            </div>

            <h2 className="mt-6 text-xl font-bold leading-relaxed text-black md:text-2xl">
              ここは二次創作者のための
              <br className="sm:hidden" />
              「ガイドラインの図書館」です
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-7 text-black/80">
              <p>
                ここは、各出版社や事務所が公開している二次創作ガイドラインをまとめて閲覧できる＜ガイドラインの図書館＞のような場所です。
              </p>
              <p>
                二次創作（イラスト、コスプレ、ゲーム実況など）のガイドラインを用意している会社はありますが、その一覧性・検索性を高めることで、よりクリエイティブ活動が加速すると考えこのサイトを作りました。
              </p>
              <p>
                あくまで閲覧のためのサイトのため、各ガイドラインに関する個別のご質問やお問い合わせ（許諾判断など）には対応していません。
              </p>
              <p>
                現在の法律では二次創作のイラストやコスプレ写真をSNSに投稿することは、著作権のうち公衆送信権に抵触する可能性が高いです。しかし、公式のガイドラインを守っている限りは安心して活動を楽しむことができます。
              </p>
              <p>
                「作りたい」「描きたい」「やってみたい」と思ったら、まずはこのサイトで、その作品の名前を検索してみてください。
              </p>
              <p>
                もし周りに、悪意なくガイドライン違反をしている人がいたら、そっと「二次創作ガイドライン.comを見て」と伝えてあげてください。それ以上の対応は権利者が行います。あなたとクリエイターとの縁や心を大切にしてください。
              </p>
            </div>

            <p className="mt-6 text-right text-xs font-medium text-black/60">
              制作：鹿乃つの
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/guideline/"
                className="inline-flex items-center justify-center rounded-full bg-main px-7 py-3 text-sm font-bold text-white transition-transform hover:scale-[1.02]"
              >
                さっそく検索する →
              </Link>
              <Link
                href="/about/"
                className="inline-flex items-center justify-center rounded-full border border-main bg-white px-7 py-3 text-sm font-bold text-main transition-colors hover:bg-beige"
              >
                サイトへの思いを読む →
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Latest Guidelines */}
      <section className="mx-auto w-full max-w-5xl px-4 py-14">
        <Reveal>
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-sub-gold">
                GUIDELINE
              </p>
              <h2 className="mt-1 text-xl font-bold text-black">
                掲載ガイドライン
              </h2>
            </div>
            <Link
              href="/guideline/"
              className="text-sm font-bold text-main hover:underline"
            >
              すべて見る（{allGuidelines.length}件）→
            </Link>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4">
          {contents.map((item, i) => (
            <Reveal key={item.id} delay={i * 60}>
              <GuidelineCard item={item} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
