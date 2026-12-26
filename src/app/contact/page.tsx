import Reveal from "@/components/Reveal";

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-16">
      <Reveal>
        <div className="border-l-4 border-main pl-4">
          <p className="text-xs font-bold tracking-[0.2em] text-sub-gold">
            CONTACT
          </p>
          <h1 className="mt-1 text-2xl font-bold text-black">お問い合わせ</h1>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div className="mt-8 rounded-2xl border border-border bg-white p-7 text-sm leading-7 text-black/80 md:p-10">
          <p>
            掲載情報の誤り・リンク切れのご報告、新規ガイドラインの掲載リクエスト、権利者様からの掲載内容修正・削除のご連絡はこちらからお送りください。
          </p>

          <div className="mt-6 rounded-xl bg-beige/70 p-5 text-xs leading-6 text-black/75">
            <p className="font-bold text-main">お問い合わせ前のご確認</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>
                当サイトは版元非公認のまとめサイトのため、個別作品の二次創作の許諾可否やガイドライン解釈のご質問には回答いたしかねます。
              </li>
              <li>
                ご返信までにお時間をいただく場合や、内容によっては回答を控えさせていただく場合がございます。あらかじめご了承ください。
              </li>
            </ul>
          </div>

          <div className="mt-8 rounded-xl border border-dashed border-border bg-bg p-8 text-center text-sm text-black/60">
            お問い合わせフォーム（Googleフォーム）を準備中です。
          </div>
        </div>
      </Reveal>
    </div>
  );
}
