import { notFound } from "next/navigation";
import { Index } from "@/__registry__";
import { setRequestLocale } from "@/lib/i18n/server";

interface PreviewPageProps {
  params: Promise<{
    slug: string[];
  }>;
}

export default async function BlockPreviewPage({ params }: PreviewPageProps) {
  setRequestLocale(((await params) as { lang?: string }).lang ?? "en");
  const { slug } = await params;
  const blockName = slug[0];
  const Component = Index[blockName]?.component;

  if (!Component) {
    notFound();
  }

  return (
    <div className="w-full h-full min-h-screen flex items-center justify-center flex-1 flex-col lg:flex-row lg:gap-8 xl:gap-0">
      <Component />
    </div>
  );
}
