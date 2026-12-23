import Reveal from "@/components/Reveal";

const FAQS = [
  {
    q: "このサイトは公式ですか？",
    a: "いいえ、当サイトは各企業・作品の公式ガイドラインへのリンクをまとめた非公式のディレクトリサイトです。",
  },
  {
    q: "掲載されているガイドラインが古い場合は？",
    a: "各ページの引用元リンクから必ず最新の公式情報をご確認ください。情報の誤りに気づいた場合はお問い合わせよりご連絡ください。",
  },
  {
    q: "掲載してほしい作品がある場合は？",
    a: "お問い合わせフォームよりご連絡ください。",
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-16">
      <Reveal>
        <h1 className="text-2xl font-bold text-black">FAQ</h1>
      </Reveal>
      <div className="mt-8 flex flex-col gap-6">
        {FAQS.map((f, i) => (
          <Reveal key={f.q} delay={i * 80}>
            <div className="rounded-xl border border-border bg-white p-6">
              <p className="font-bold text-main">Q. {f.q}</p>
              <p className="mt-2 text-sm leading-7 text-black/70">A. {f.a}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
