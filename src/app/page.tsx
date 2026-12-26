import Link from "next/link";
import { getAllGuidelines } from "@/lib/microcms";
import GuidelineCard from "@/components/GuidelineCard";
import HeroSearchForm from "@/components/HeroSearchForm";
import Reveal from "@/components/Reveal";

export default async function Home() {
  const allGuidelines = await getAllGuidelines();
  const contents = allGuidelines.slice(0, 6);

  return (
    <div className="flex flex-col">
      {/* Studio-style Hero: asymmetric rounded translucent white panel */}
      <section className="relative flex min-h-[calc(100vh-4rem)] w-full items-center p-4 sm:p-8 lg:min-h-screen lg:p-[50px]">
        <div className="relative flex min-h-[540px] w-full flex-col justify-center rounded-tl-[4px] rounded-tr-[40px] rounded-br-[4px] rounded-bl-[40px] bg-white/60 px-6 py-16 lg:min-h-[calc(100vh-100px)] lg:rounded-tr-[60px] lg:rounded-bl-[60px] lg:pl-[240px] lg:pr-16">
          <div className="max-w-[540px]">
            <h1 className="text-3xl font-medium leading-[1.8] tracking-[0.15em] text-main sm:text-4xl">
              二次創作するなら
              <br />
              まず検索。
            </h1>

            <div className="mt-12">
              <HeroSearchForm />
            </div>

            <p className="mt-6 text-xs font-medium leading-[1.9] tracking-[0.12em] text-main sm:text-sm">
              検索窓から、お好きな作品名や企業名を検索してみてください。
              <br />
              Guidelineページより、登録中の全 {allGuidelines.length}{" "}
              件のガイドライン一覧がご確認いただけます。各ガイドラインは版元非公認で掲載しております。
            </p>
          </div>

          {/* Studio-style vertical SCROLL indicator */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-8 -bottom-10 hidden items-start gap-1.5 lg:flex"
          >
            <span className="mt-1.5 block h-[120px] w-px bg-main" />
            <span
              className="font-en text-[10px] font-bold tracking-[0.16em] text-main"
              style={{ writingMode: "vertical-rl" }}
            >
              SCROLL
            </span>
          </div>
        </div>
      </section>

      {/* Studio-style PURPOSE section */}
      <section className="mx-auto flex w-full max-w-[1400px] flex-col px-6 pt-20 pb-20 lg:items-end lg:pt-24 lg:pr-[70px] lg:pb-32 lg:pl-[250px]">
        <Reveal className="w-full">
          <div className="mb-14 lg:mb-20">
            <p className="font-en text-5xl font-semibold leading-[1.2] tracking-[0.1em] text-main sm:text-6xl lg:text-[72px]">
              PURPOSE
            </p>
            <p className="mt-2 text-sm font-semibold tracking-[0.15em] text-sub-gold sm:text-lg">
              このサイトへの思いと目的
            </p>
          </div>
        </Reveal>

        <Reveal delay={80} className="w-full max-w-[740px]">
          <h2 className="text-2xl font-medium leading-[1.8] tracking-[0.15em] text-main sm:text-[32px]">
            ここは二次創作者のための
            <br />
            ガイドラインの図書館です
          </h2>

          <p className="mt-4 mb-10 text-sm font-semibold tracking-[0.1em] text-main">
            鹿乃つの
          </p>

          <div className="space-y-6 text-justify text-base font-medium leading-[2.3] tracking-[0.12em] text-main sm:text-[17px]">
            <p>
              ここは、各出版社や事務所が公開している二次創作ガイドラインをまとめて閲覧できる＜ガイドラインの図書館＞のような場所です。
            </p>
            <p>
              二次創作（イラスト、コスプレ、ゲーム実況など）のガイドラインを用意している会社はありますが、その一覧性・検索性を高めることで、よりクリエイティブ活動が加速すると考えこのサイトを作りました。
            </p>
            <p>
              あくまで閲覧のためのサイトのため、各ガイドラインに関する質問やお問い合わせには対応していません。
            </p>
            <p>
              現在の法律では二次創作のイラストやコスプレ写真をSNSに投稿することは、著作権のうち公衆送信権に抵触する可能性が高いです。しかし、ガイドラインを守っている限りは安心して創作活動を楽しむことができます。
            </p>
            <p>
              「作りたい」「描きたい」「やってみたい」と思ったら、まずはこのサイトで、その作品の名前を検索してみてください。
            </p>
            <p>
              もし周りに、悪意なくガイドライン違反をしている人がいたら、そっと「二次創作ガイドライン.comを見て」と伝えてあげてください。それ以上の対応は権利者が行います。あなたとクリエイターとの縁や心を大切にしてください。
            </p>
          </div>

          <div className="mt-14 flex flex-col items-center justify-around gap-5 sm:flex-row">
            <Link
              href="/guideline/"
              className="studio-btn w-full max-w-[260px] px-6 py-3.5"
            >
              <span className="font-en text-lg font-semibold tracking-[0.08em]">
                SEARCH
              </span>
              <span className="text-xs font-semibold">さっそく検索</span>
              <span className="studio-btn-arrow ml-1 text-sm">▸</span>
            </Link>

            <Link
              href="/about/"
              className="studio-btn w-full max-w-[260px] px-6 py-3.5"
            >
              <span className="font-en text-lg font-semibold tracking-[0.08em]">
                ABOUT
              </span>
              <span className="text-xs font-semibold">サイトへの思い</span>
              <span className="studio-btn-arrow ml-1 text-sm">▸</span>
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Latest Guidelines in Studio white rounded sheet */}
      <section className="px-4 pb-12 sm:px-8 lg:pr-[50px] lg:pl-[200px]">
        <div className="mx-auto max-w-[1160px] rounded-[40px] bg-white px-6 pb-16 pt-12 lg:rounded-[60px] lg:px-14 lg:pb-20">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
            <div>
              <p className="font-en text-3xl font-semibold tracking-[0.1em] text-main sm:text-4xl">
                GUIDELINE
              </p>
              <p className="mt-1 text-xs font-semibold tracking-[0.15em] text-sub-gold">
                掲載ガイドライン（最新）
              </p>
            </div>
            <Link
              href="/guideline/"
              className="font-en px-2 py-1 text-sm font-semibold tracking-[0.1em] text-main transition-colors hover:bg-hover"
            >
              VIEW ALL ({allGuidelines.length}) →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2">
            {contents.map((item, i) => (
              <Reveal key={item.id} delay={(i % 4) * 50}>
                <GuidelineCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
