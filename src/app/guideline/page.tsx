import { Suspense } from "react";
import { CATEGORIES, getAllGuidelines } from "@/lib/microcms";
import GuidelineExplorer from "@/components/GuidelineExplorer";

export default async function GuidelineListPage() {
  const items = await getAllGuidelines();

  return (
    <div className="px-4 pt-12 pb-12 sm:px-8 lg:pt-[100px] lg:pr-[50px] lg:pl-[200px]">
      <div className="mx-auto max-w-[1160px] rounded-[40px] bg-white px-6 pb-20 lg:rounded-[60px] lg:px-[50px] lg:pb-[100px]">
        <div className="-mt-6 mb-10 pt-2 text-center lg:-mt-9">
          <h1 className="font-en text-4xl font-semibold tracking-[0.1em] text-main sm:text-5xl">
            GUIDELINE
          </h1>
          <p className="mt-2 text-sm font-semibold tracking-[0.15em] text-sub-gold">
            ガイドライン
          </p>
        </div>

        <Suspense
          fallback={
            <p className="py-12 text-center text-sm text-main/60">
              ガイドラインを読み込み中です…
            </p>
          }
        >
          <GuidelineExplorer items={items} categories={CATEGORIES} />
        </Suspense>
      </div>
    </div>
  );
}
