import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-16">
      <Reveal>
        <div className="border-l-4 border-main pl-4">
          <p className="text-xs font-bold tracking-[0.2em] text-sub-gold">
            ABOUT US
          </p>
          <h1 className="mt-1 text-2xl font-bold text-black">
            わたしたちの思い
          </h1>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div className="mt-8 rounded-2xl border border-border bg-white p-7 md:p-10">
          <h2 className="text-xl font-bold leading-snug text-main md:text-2xl">
            「まずは二次創作ガイドライン.com」を常識に
          </h2>

          <div className="mt-6 space-y-5 text-sm leading-7 text-black/80">
            <p>
              SNSやスマホ・タブレットの普及で、誰でも二次創作にチャレンジしやすくなった現代。コミケが始まった1975年から二次創作人口は数百倍にまで増え、かつてない盛り上がりを見せています。
            </p>
            <p>
              しかし身近な先輩がルールを教えてくれるような「自治」で成り立っていたこの界隈。現在では、行き過ぎた自治や正義感がいじめ・誹謗中傷を引き起こすケースも増え、深刻な問題になっています。
            </p>
            <p>
              人や作品を守ってきたはずのルールや界隈内の暗黙の常識。
              <br />
              それが今では【知らずに逸脱した人を叩く武器】になっているのです。
            </p>
            <p>
              しかし、全ての二次創作者は未来の原作者の卵です。
              <br />
              私たちが「神作品」に出会い続けるためには、二次創作者たちが自由にのびのびと創作に励める環境が必要です。
            </p>
            <p>
              法律やルール、炎上や批判を恐れず、安心してのびのびと創作活動に励んでもらうには、どうしたらいいのか。
            </p>
            <p>
              大阪万博にコスプレで行っただけで大バッシングを浴び、過去の制作物から現在のコスプレまで、全てに誹謗中傷をされるようになった私、鹿乃つのが、自身の体験をきっかけにこのサイトを作りました。
            </p>
            <p>
              二次創作（イラスト、コスプレ、ゲーム実況など）のガイドラインを用意している会社はありますが、クリエイターがそれを探しやすくするとよりクリエイティブ活動が加速すると考えたのです。
            </p>
            <p>
              また、現状では「描いたイラストをSNSにあげてみよう！」「明日コスプレイベントに行ってみよう！」と思い立った新規参入者が、ガイドラインの存在を知らずに破ってしまうパターンも大いにあります。恥ずかしながら私自身も、周りの先輩に教えてもらうまでガイドラインのことを知りませんでした。
            </p>
            <p>
              その「教える」の初手が、SNSでの過度なバッシングになってしまうケースが後を絶たない中、ガイドラインはクリエイターが自分を守る「盾」になると信じています。
            </p>
            <p>
              ルールが、人を責めるためでなく、守るために機能するように。
              <br />
              知らず知らずのうちにルール違反をして、悲しい思いをしないように。
            </p>
            <p>
              友達同士で、ご家庭で、「二次創作をするなら二次創作ガイドライン.comへ」が当たり前になった世界をつくりたい。
            </p>
            <p>
              そうして全てのクリエイターが楽しく生き生きと創作活動に励める世界をみんなで作り続ける風土を醸成する。それが私の願いです。
            </p>
          </div>

          <p className="mt-8 text-right text-sm font-bold text-black">
            鹿乃つの
          </p>
        </div>
      </Reveal>

      <Reveal delay={140}>
        <div className="mt-8 rounded-xl border border-border bg-beige/70 p-6 text-xs leading-6 text-black/75">
          <p className="font-bold text-main">ご利用にあたってのご注意</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>
              当サイトは各版元・権利元とは関係のない非公認のディレクトリ（まとめ）サイトです。
            </li>
            <li>
              個別作品の許諾判断やガイドライン解釈のご質問には回答いたしかねます。
            </li>
            <li>
              ガイドラインは随時改定されるため、実際の創作・発表にあたっては必ず各公式サイトの最新原文をご確認ください。
            </li>
          </ul>
          <div className="mt-5">
            <Link
              href="/guideline/"
              className="inline-block rounded-full bg-main px-6 py-2.5 text-xs font-bold text-white"
            >
              ガイドライン一覧を見る →
            </Link>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
