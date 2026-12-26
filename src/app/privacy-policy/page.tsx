import Reveal from "@/components/Reveal";

export default function PrivacyPolicyPage() {
  return (
    <div className="px-4 pt-12 pb-12 sm:px-8 lg:pt-[100px] lg:pr-[50px] lg:pl-[200px]">
      <div className="mx-auto max-w-[1160px] rounded-[40px] bg-white px-6 pb-20 lg:rounded-[60px] lg:px-[70px] lg:pb-[100px]">
        <div className="-mt-6 mb-14 pt-2 text-center lg:-mt-9">
          <h1 className="font-en text-3xl font-semibold tracking-[0.1em] text-main sm:text-5xl">
            PRIVACY POLICY
          </h1>
          <p className="mt-2 text-sm font-semibold tracking-[0.15em] text-sub-gold">
            プライバシーポリシー・免責事項
          </p>
        </div>

        <Reveal>
          <div className="mx-auto max-w-[740px] space-y-9 text-sm leading-[2] tracking-[0.08em] text-black">
            <section>
              <h2 className="text-base font-bold text-main">
                1. 個人情報の取得と利用目的
              </h2>
              <p className="mt-2">
                二次創作ガイドライン.com（以下「当サイト」）では、お問い合わせフォーム（Googleフォーム等の外部サービスを含みます）を通じて、お名前（ハンドルネーム可）・メールアドレス・お問い合わせ内容等をご入力いただく場合があります。取得した情報は、お問い合わせへの確認・回答および掲載情報の改善のためにのみ利用し、それ以外の目的では利用いたしません。
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-main">
                2. 個人情報の第三者提供
              </h2>
              <p className="mt-2">
                当サイトは、法令に基づく場合を除き、ご本人の同意なく個人情報を第三者に開示・提供することはありません。
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-main">
                3. 免責事項（重要）
              </h2>
              <p className="mt-2">
                当サイトは、各出版社・ゲーム会社・事務所等の権利元が公式に公開している二次創作ガイドラインへのリンクと要点を整理した、版元非公認のまとめサイトです。
              </p>
              <p className="mt-2">
                掲載内容の正確性・最新性の維持に努めておりますが、各ガイドラインは権利元により予告なく変更・廃止されることがあります。当サイトの情報を利用して行う二次創作活動その他の行為については、必ず利用者ご自身の責任において各権利元の最新公式発表をご確認の上でご判断ください。当サイトの利用により生じたトラブルや損害について、運営者は一切の責任を負いかねます。
              </p>
              <p className="mt-2">
                また、個別作品のガイドライン解釈や許諾可否に関するお問い合わせには回答いたしかねます。
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-main">
                4. 著作権・掲載内容の修正について
              </h2>
              <p className="mt-2">
                当サイトで言及している作品名・企業名等の権利は、各権利者に帰属します。権利者様より掲載内容の修正・削除等のご連絡をいただいた場合は、速やかに対応いたします。お問い合わせページよりご連絡ください。
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-main">
                5. ポリシーの変更
              </h2>
              <p className="mt-2">
                当サイトは、法令の改正や運営方針の変更に伴い、本ポリシーを適宜見直し、予告なく改定することがあります。改定後の内容は当ページに掲載した時点から効力を生じるものとします。
              </p>
            </section>

            <div className="border-t border-border pt-5 text-xs text-main/70">
              <p>制定日：2026年12月26日</p>
              <p>運営：二次創作ガイドライン.com（鹿乃つの）</p>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
