import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function AboutPage() {
  return (
    <div className="px-4 pt-12 pb-12 sm:px-8 lg:pt-[100px] lg:pr-[50px] lg:pl-[200px]">
      <div className="mx-auto max-w-[1160px] rounded-[40px] bg-white px-6 pb-20 lg:rounded-[60px] lg:px-[70px] lg:pb-[100px]">
        <div className="-mt-6 mb-14 pt-2 text-center lg:-mt-9 lg:mb-20">
          <h1 className="font-en text-4xl font-semibold tracking-[0.1em] text-main sm:text-5xl">
            ABOUT US
          </h1>
          <p className="mt-2 text-sm font-semibold tracking-[0.15em] text-sub-gold">
            わたしたちの思い
          </p>
        </div>

        <div className="mx-auto max-w-[760px]">
          <Reveal>
            <h2 className="text-center text-2xl font-medium leading-[1.8] tracking-[0.12em] text-main sm:text-[34px]">
              「まずは二次創作ガイドライン.com」
              <br />
              を常識に
            </h2>

            <p className="font-en mt-4 mb-14 text-center text-xs font-semibold tracking-[0.14em] text-main/75">
              nijisousaku-guideline.com
            </p>
          </Reveal>

          <Reveal delay={80}>
            <div className="space-y-6 text-justify text-base font-medium leading-[2.3] tracking-[0.12em] text-main">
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

            <p className="mt-10 text-right text-sm font-semibold tracking-[0.12em] text-main">
              鹿乃つの
            </p>
          </Reveal>

          <Reveal delay={140}>
            <div className="mt-14 border-t border-dotted border-border pt-10 text-center">
              <Link
                href="/guideline/"
                className="studio-btn w-full max-w-[320px] px-8 py-4"
              >
                <span className="font-en text-lg font-semibold tracking-[0.1em]">
                  GUIDELINE
                </span>
                <span className="text-xs font-semibold">一覧をさがす</span>
                <span className="studio-btn-arrow ml-1">▸</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
