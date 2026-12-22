import { DomUtils } from "htmlparser2";
import { CHECKS } from "./checks";
import { buildPage } from "./page";
import {
  SCORE_CATEGORIES,
  type CheckResult,
  type CheckStatus,
  type SiteScore,
} from "./types";

const CREDIT: Record<CheckStatus, number> = { pass: 1, warn: 0.5, fail: 0 };

/** Scores a page from its HTML and CSS. The same input always scores the same. */
export function scorePage(
  html: string,
  css: string[],
  url: string,
): Omit<SiteScore, "scannedAt"> {
  const page = buildPage(html, css);
  const ran = CHECKS.flatMap((check) => {
    const finding = check.run(page);
    return finding ? [{ check, finding }] : [];
  });
  const total = ran.reduce((sum, { check }) => sum + check.weight, 0) || 1;
  const share = (items: typeof ran): number => {
    const weight = items.reduce((sum, { check }) => sum + check.weight, 0);
    const earned = items.reduce(
      (sum, { check, finding }) => sum + check.weight * CREDIT[finding.status],
      0,
    );
    return weight === 0 ? 0 : Math.round((earned / weight) * 100);
  };

  const checks: CheckResult[] = ran
    .map(({ check, finding }) => ({
      id: check.id,
      category: check.category,
      status: finding.status,
      title: finding.title,
      detail: finding.detail,
      fix: finding.status === "pass" ? "" : (finding.fix ?? ""),
      lost:
        Math.round(
          ((check.weight * (1 - CREDIT[finding.status])) / total) * 1000,
        ) / 10,
      ...(check.skill ? { skill: check.skill } : {}),
    }))
    .sort((a, b) => b.lost - a.lost);

  const heading = page.elements.find(
    (e) =>
      e.name === "title" &&
      (e.parent as { name?: string } | null)?.name !== "svg",
  );
  return {
    url,
    host: new URL(url).host.replace(/^www\./, ""),
    title: heading ? DomUtils.textContent(heading).trim().slice(0, 140) : "",
    score: share(ran),
    categories: SCORE_CATEGORIES.flatMap((name) => {
      const items = ran.filter(({ check }) => check.category === name);
      return items.length ? [{ name, score: share(items) }] : [];
    }),
    checks,
    // Little text, or many classes with hardly any CSS: JavaScript we don't
    // run fills in the rest.
    partial:
      page.text.length < 300 ||
      (page.allCss.length < 2000 &&
        page.elements.filter((e) => e.attribs.class).length > 40),
  };
}
