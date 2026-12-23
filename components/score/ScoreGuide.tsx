import { Section } from "@/components/global/Section";
import { StepCards } from "@/components/global/StepCards";
import { LandingFaqAccordion } from "@/components/landing/faq/LandingFaqAccordion";
import { CHECKS } from "@/lib/site-score/checks";
import { SCORE_CATEGORIES, type ScoreCategory } from "@/lib/site-score/types";

const BAND = "w-full px-6 py-12 sm:px-10 md:px-12";
const H2 = "text-xl font-medium tracking-tight text-foreground";

const STEPS: readonly string[] = [
  "Paste the address of any public web page.",
  "The checker downloads the page's HTML and CSS, then keeps the styles the page uses.",
  "It runs fixed checks on type, color, layout, motion, accessibility and polish.",
  "You get a score out of 100 and a list of fixes, biggest gain first.",
];

const COVERS: Record<ScoreCategory, string> = {
  Typography:
    "How many font sizes and typefaces you use, text too small to read, and whether text shows while fonts load.",
  Color:
    "Text contrast against its background, the size of your palette, and support for light and dark.",
  Layout:
    "Whether the page adapts to phones, spacing that follows a grid, matching corner radii, and images that hold their space.",
  Motion:
    "Support for reduced motion, slow or careless transitions, and animations that make the page stutter.",
  Accessibility:
    "Alt text, named buttons and links, form labels, visible keyboard focus, heading order, zoom and page language.",
  Polish:
    "The share image, the title and description shown in search, and the browser tab icon.",
};

export const SCORE_FAQ: readonly { q: string; a: string }[] = [
  {
    q: "Is the website design checker free?",
    a: "Yes. It's free, there's no sign-up, and you can score any public page, including sites you don't own.",
  },
  {
    q: "How is the design score calculated?",
    a: `The checker runs up to ${CHECKS.length} checks. A pass earns full points, a warning earns half and a fail earns none. Text contrast is the heaviest single check, and accessibility is the heaviest group. Checks that don't apply to your page are left out, so they never lower your score.`,
  },
  {
    q: "What is a good website design score?",
    a: "90 or more is excellent and 75 to 89 is good. From 55 to 74 a page needs polish, and below 55 it needs work.",
  },
  {
    q: "Does it use AI to rate my design?",
    a: "No. Every check is a fixed rule, so the same page always gets the same score, and each finding shows what was measured. It can't judge taste, only the details that make a design consistent, readable and accessible.",
  },
  {
    q: "How is this different from Lighthouse or PageSpeed Insights?",
    a: "Those tools focus on speed, with accessibility and SEO audits alongside. This one looks at design: type scale, palette, spacing, corner radii and motion. They work well together.",
  },
  {
    q: "Why can't my site be scored?",
    a: "The checker reads the page's code and doesn't run JavaScript. Pages that stay blank until JavaScript runs, and sites that block automated visits, can't be scored.",
  },
  {
    q: "How do I improve my score?",
    a: "Start at the top of the fix list, where the biggest gains are. You can also copy every fix as one prompt for a coding agent such as Claude Code or Cursor. Results refresh after 10 minutes, so you can fix something and score the page again.",
  },
];

/** What the checker does and covers, in the server HTML for search engines. */
export function ScoreGuide(): React.ReactElement {
  return (
    <>
      <Section innerClassName={BAND}>
        <h2 className={H2}>How the website design checker works</h2>
        <StepCards steps={STEPS} className="mt-6" />
      </Section>

      <Section innerClassName={BAND}>
        <h2 className={H2}>What your design score covers</h2>
        <dl className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {SCORE_CATEGORIES.map((name) => (
            <div key={name}>
              <dt className="text-base font-medium text-foreground">{name}</dt>
              <dd className="mt-2 text-sm leading-6 text-pretty text-muted-foreground">
                {COVERS[name]}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section
        ruled={false}
        className="flex flex-1"
        innerClassName="w-full px-6 pt-12 sm:px-10 md:px-12"
      >
        <h2 className={H2}>Questions about the score</h2>
        <LandingFaqAccordion
          keepMounted
          items={SCORE_FAQ}
          className="-mx-6 mt-2 sm:-mx-10 md:-mx-12"
        />
      </Section>
    </>
  );
}
