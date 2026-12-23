import Link from "next/link";
import { getAllGuidelines } from "@/lib/microcms";
import GuidelineCard from "@/components/GuidelineCard";
import Reveal from "@/components/Reveal";

export default async function Home() {
  const allGuidelines = await getAllGuidelines();
  const contents = allGuidelines.slice(0, 8);

  return (
    <div className="flex flex-col">
      <section className="bg-gradient-to-b from-main to-[#0d3d86] px-4 py-24 text-center text-white">
        <Reveal>
          <p className="text-sm font-medium tracking-widest text-sub-gold">
            SECONDARY CREATION GUIDELINE DIRECTORY
          </p>
          <h1 className="mx-auto mt-4 max-w-2xl text-3xl font-black leading-relaxed md:text-4xl">
            同人誌も、コスプレも、
            <br />
            二次創作をするなら
            <br />
            二次創作ガイドライン.com
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-sm text-white/80">
            各作品・企業が公式に発表している二次創作ガイドラインの置き場です。
          </p>
        </Reveal>
        <Reveal delay={150}>
          <div className="mt-10">
            <Link
              href="/guideline"
              className="inline-block rounded-full bg-sub-gold px-8 py-3 text-sm font-bold text-white transition-transform hover:scale-105"
            >
              ガイドラインを探す
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto w-full max-w-5xl px-4 py-16">
        <Reveal>
          <h2 className="mb-8 text-xl font-bold text-black">
            新着ガイドライン
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4">
          {contents.map((item, i) => (
            <Reveal key={item.id} delay={i * 80}>
              <GuidelineCard item={item} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
