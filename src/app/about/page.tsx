import Reveal from "@/components/Reveal";

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-16">
      <Reveal>
        <h1 className="text-2xl font-bold text-black">About</h1>
        <p className="mt-6 text-sm leading-7 text-black/70">
          二次創作ガイドライン.comは、各企業・作品が公式に発表している二次創作ガイドラインをまとめたディレクトリサイトです。
        </p>
      </Reveal>
    </div>
  );
}
