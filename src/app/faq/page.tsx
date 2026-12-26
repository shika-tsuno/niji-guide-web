import Link from "next/link";
import Reveal from "@/components/Reveal";

type FaqItem = {
  q: string;
  a: string[];
  bullets?: string[];
  link?: { label: string; href: string };
};

const FAQS: FaqItem[] = [
  {
    q: "このサイトは版元（公式）が運営していますか？",
    a: [
      "いいえ。当サイトは、各企業・作品が公式に公開している二次創作ガイドラインを探しやすく整理した非公式のディレクトリサイトです。個別の許諾判断は行っておりませんので、必ずリンク先の公式発表をご確認ください。",
    ],
  },
  {
    q: "ガイドラインがない作品の創作をする場合に、気をつけると良い点は？",
    a: [
      "公式ガイドラインが発表されていない作品では、著作権法上の原則（権利者の許諾が必要）を前提としつつ、一般的に以下の点に十分ご注意ください。",
    ],
    bullets: [
      "作品の公式ロゴを使わないこと（公式商品との区別がつかないため、取り下げ要請の対象になりやすいです）",
      "作中のイラスト・映像・文字などをそのまま転載・トレースしないこと",
      "同人誌や写真集を頒布する際は、実費を大きく超える利益目的の価格設定をしないこと",
      "公式と誤認されるような表記・振る舞いをしないこと",
    ],
  },
  {
    q: "ガイドライン違反と思われる作品を見つけたら？",
    a: [
      "当サイトは版元や一次創作者の利益を守ることが重要であると同時に、クリエイター個人の心を守ることも重要だと考えています。",
      "そのため、SNS等でクリエイター本人へ直接攻撃・注意喚起を行うことは推奨しておりません。改めて最新の公式ガイドラインをご確認の上、版元の利益を侵害している可能性が高い場合は、一度のみ版元の公式窓口へ静かにお知らせすることを推奨いたします。",
    ],
  },
  {
    q: "「非営利目的」でよく言われる「実費」の範囲とは？",
    a: [
      "版元によって定義が異なる場合がありますが、一般的には制作や頒布に直接かかった以下のような費用が目安とされます（これ以外が含まれた場合にただちに違反になるとは限りませんが、必ず各公式ガイドラインの定義をご確認ください）。",
    ],
    bullets: ["印刷代・製本代", "イベント参加費（サークル出店料）", "会場までの交通費・搬入費"],
  },
  {
    q: "ゲーム実況配信のサムネイルで、パッケージやゲーム中の画像を使いたい",
    a: [
      "公式サイトや配信ガイドライン内で、配信者向け素材キットが配布されている場合はそちらをご利用ください。配布がない場合は、以下の点に留意することを推奨いたします。",
    ],
    bullets: [
      "パッケージ写真や公式サイトの宣伝画像を無断転用しないこと",
      "ガイドラインで許可された範囲のゲーム内スクリーンショット等で対応すること",
    ],
  },
  {
    q: "権利者の連絡先が不明な著作物の利用許可を取りたい場合は？",
    a: [
      "相当な調査を行っても権利者が不明で連絡が取れない場合、文化庁の「著作権者不明等の場合の裁定制度」が設けられています。手続きの詳細は文化庁の公式解説ページをご参照ください。",
    ],
    link: {
      label: "文化庁：著作権者不明等の場合の裁定制度 →",
      href: "https://www.bunka.go.jp/seisaku/chosakuken/seidokaisetsu/chosakukensha_fumei/1414110.html",
    },
  },
  {
    q: "掲載情報の誤りを見つけた・新しく作品を掲載してほしい場合は？",
    a: [
      "ガイドラインの改定やリンク切れにお気づきの場合、または追加リクエストがある場合は、お問い合わせページよりお知らせください。",
    ],
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-16">
      <Reveal>
        <div className="border-l-4 border-main pl-4">
          <p className="text-xs font-bold tracking-[0.2em] text-sub-gold">FAQ</p>
          <h1 className="mt-1 text-2xl font-bold text-black">よくある質問</h1>
        </div>
      </Reveal>

      <div className="mt-8 flex flex-col gap-5">
        {FAQS.map((f, i) => (
          <Reveal key={f.q} delay={i * 50}>
            <div className="rounded-xl border border-border bg-white p-6">
              <p className="font-bold leading-snug text-main">Q. {f.q}</p>
              <div className="mt-3 space-y-2 text-sm leading-7 text-black/80">
                {f.a.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {f.bullets && (
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-black/75">
                    {f.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                {f.link && (
                  <p className="pt-1">
                    <a
                      href={f.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-main hover:underline"
                    >
                      {f.link.label}
                    </a>
                  </p>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={200}>
        <div className="mt-10 text-center">
          <Link
            href="/contact/"
            className="inline-block rounded-full border border-main bg-white px-7 py-3 text-sm font-bold text-main transition-colors hover:bg-beige"
          >
            お問い合わせページへ →
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
