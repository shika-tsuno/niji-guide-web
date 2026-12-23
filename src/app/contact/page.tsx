import Reveal from "@/components/Reveal";

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-16">
      <Reveal>
        <h1 className="text-2xl font-bold text-black">お問い合わせ</h1>
        <p className="mt-6 text-sm leading-7 text-black/70">
          掲載情報の誤りのご指摘、掲載リクエストなどはこちらからご連絡ください。
        </p>
        {/* TODO: フォーム実装（現時点ではプレースホルダー） */}
      </Reveal>
    </div>
  );
}
