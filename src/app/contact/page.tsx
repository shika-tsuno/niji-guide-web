import Reveal from "@/components/Reveal";

export default function ContactPage() {
  return (
    <div className="px-4 pt-12 pb-12 sm:px-8 lg:pt-[100px] lg:pr-[50px] lg:pl-[200px]">
      <div className="mx-auto max-w-[1160px] rounded-[40px] bg-white px-6 pb-20 lg:rounded-[60px] lg:px-[70px] lg:pb-[100px]">
        <div className="-mt-6 mb-14 pt-2 text-center lg:-mt-9">
          <h1 className="font-en text-4xl font-semibold tracking-[0.1em] text-main sm:text-5xl">
            CONTACT
          </h1>
          <p className="mt-2 text-sm font-semibold tracking-[0.15em] text-sub-gold">
            お問い合わせ
          </p>
        </div>

        <div className="mx-auto max-w-[740px]">
          <Reveal>
            <p className="text-sm leading-[2] tracking-[0.08em] text-main">
              掲載情報の誤り・リンク切れのご報告、新規ガイドラインの掲載リクエスト、権利者様からの掲載内容修正・削除のご連絡はこちらからお送りください。
            </p>

            <div className="mt-8 rounded bg-beige/75 p-6 text-xs leading-[1.9] tracking-[0.08em] text-main/85">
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

            <div className="mt-10 rounded border border-dashed border-border bg-bg p-10 text-center text-sm tracking-[0.08em] text-black/60">
              お問い合わせフォーム（Googleフォーム）を準備中です。
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
