import { PageTransition } from "@/components/motion/PageTransition";
import { PageMotion } from "@/components/motion/PageMotion";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PreviewBanner } from "@/components/sections/PreviewBanner";
import { WorkArticle } from "@/components/sections/WorkArticle";
import { getWorkPreview, previewImageBase } from "@/lib/workPreview";

export const metadata: Metadata = {
  title: "Превʼю розбору",
  robots: { index: false, follow: false },
};

/** Динамічна сторінка: залежить від cookie входу, тому не готується заздалегідь. */
export const instant = false;

export default async function WorkPreviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = await getWorkPreview(slug);
  if (!work) notFound();

  return (
    <PageTransition>
      <main>
        <PageMotion>
          <PreviewBanner slug={slug} draft={work.entry.draft} />
          <WorkArticle entry={work.entry} content={work.content} sizes={{}} imageBase={previewImageBase} />
        </PageMotion>
      </main>
    </PageTransition>
  );
}
