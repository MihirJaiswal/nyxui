import IntroductionPage from "@/components/docs/Introduction";
import { setRequestLocale } from "@/lib/i18n/server";

const DocsPage = async ({ params }: { params: Promise<{ lang: string }> }) => {
  setRequestLocale(((await params) as { lang?: string }).lang ?? "en");
  return <IntroductionPage />;
};

export default DocsPage;
