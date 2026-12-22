import "server-only";

import { getCloudflareContext } from "@opennextjs/cloudflare";
import { fetchSite, parseSite, ScanError } from "./fetch-site";
import { scorePage } from "./score";
import type { SiteScore } from "./types";

/** How long a result is reused. Short, so people can fix and score again. */
export const SCORE_TTL_SECONDS = 600;
/** Bump when checks change, so old results aren't mixed with new ones. */
const VERSION = 1;

interface RateLimiter {
  limit: (options: { key: string }) => Promise<{ success: boolean }>;
}

// `caches.default` exists on Workers only; `next dev` uses the map.
const local = new Map<string, { at: number; result: SiteScore }>();
const edgeCache = (): Cache | undefined =>
  typeof caches === "undefined"
    ? undefined
    : (caches as unknown as { default?: Cache }).default;

async function readCache(key: string): Promise<SiteScore | null> {
  const edge = edgeCache();
  if (edge) {
    const hit = await edge.match(key);
    return hit ? ((await hit.json()) as SiteScore) : null;
  }
  const hit = local.get(key);
  return hit && Date.now() - hit.at < SCORE_TTL_SECONDS * 1000
    ? hit.result
    : null;
}

async function writeCache(key: string, result: SiteScore): Promise<void> {
  const edge = edgeCache();
  if (edge) {
    await edge.put(
      key,
      Response.json(result, {
        headers: { "Cache-Control": `public, max-age=${SCORE_TTL_SECONDS}` },
      }),
    );
    return;
  }
  if (local.size > 200) local.clear();
  local.set(key, { at: Date.now(), result });
}

async function withinLimit(visitor: string): Promise<boolean> {
  try {
    const { env } = await getCloudflareContext({ async: true });
    const limiter = (env as { SCORE_LIMIT?: RateLimiter }).SCORE_LIMIT;
    return limiter ? (await limiter.limit({ key: visitor })).success : true;
  } catch {
    // No binding outside Workers.
    return true;
  }
}

/** Scores a site, reusing a recent result. Throws ScanError with a reason. */
export async function scanSite(
  input: string,
  headers: Headers,
): Promise<SiteScore> {
  const url = parseSite(input);
  const key = `https://nyxui.com/__score/v${VERSION}?u=${encodeURIComponent(url.href)}`;
  const cached = await readCache(key);
  if (cached) return cached;

  if (!(await withinLimit(headers.get("cf-connecting-ip") ?? "unknown")))
    throw new ScanError("That's a lot of scans. Wait a minute and try again.");

  const site = await fetchSite(url.href);
  const result: SiteScore = {
    ...scorePage(site.html, site.css, site.url),
    // The address asked for, not a regional redirect, so links and cards match.
    url: url.href,
    scannedAt: new Date().toISOString(),
  };
  await writeCache(key, result);
  return result;
}
