export const SCORE_CATEGORIES = [
  "Typography",
  "Color",
  "Layout",
  "Motion",
  "Accessibility",
  "Polish",
] as const;
export type ScoreCategory = (typeof SCORE_CATEGORIES)[number];

export type CheckStatus = "pass" | "warn" | "fail";

export interface CheckResult {
  id: string;
  category: ScoreCategory;
  status: CheckStatus;
  /** What was found, in one short line. */
  title: string;
  /** The evidence: numbers, values, or the elements involved. */
  detail: string;
  /** What to do about it. Empty when the check passed. */
  fix: string;
  /** Points out of 100 this check cost the site. */
  lost: number;
  /** Nyx UI skill that covers it. */
  skill?: string;
}

export interface SiteScore {
  /** Final address after redirects. */
  url: string;
  host: string;
  title: string;
  score: number;
  categories: { name: ScoreCategory; score: number }[];
  checks: CheckResult[];
  /** True when the page is mostly drawn by JavaScript we don't run. */
  partial: boolean;
  scannedAt: string;
}
