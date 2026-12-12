import SidebarLayout from "@/components/global/SidebarLayout";
import ComponentGrid from "@/components/components/gallery/ComponentGrid";
import { setRequestLocale } from "@/lib/i18n/server";
import type { Metadata } from "next";
import { withLanguages } from "@/lib/i18n/seo";

export default async function TemplatesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  setRequestLocale(((await params) as { lang?: string }).lang ?? "en");
  return (
    <SidebarLayout>
      <ComponentGrid type="templates" />
    </SidebarLayout>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const locale = setRequestLocale(
    ((await params) as { lang?: string }).lang ?? "en",
  );
  return withLanguages({}, "/templates", locale);
}
