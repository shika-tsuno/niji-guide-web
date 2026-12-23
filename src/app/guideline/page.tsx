import { Suspense } from "react";
import { CATEGORIES, getAllGuidelines } from "@/lib/microcms";
import GuidelineExplorer from "@/components/GuidelineExplorer";

export default async function GuidelineListPage() {
  const items = await getAllGuidelines();

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-16">
      <Suspense
        fallback={
          <p className="text-sm text-black/60">ガイドラインを読み込み中です…</p>
        }
      >
        <GuidelineExplorer items={items} categories={CATEGORIES} />
      </Suspense>
    </div>
  );
}
