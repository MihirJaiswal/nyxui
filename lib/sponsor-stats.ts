import "server-only";

/**
 * Live audience numbers for /sponsor, read from PostHog's Query API.
 *
 * The page itself is what's cached: it re-renders on its `revalidate` timer,
 * and on Cloudflare those re-renders skip the data cache and ask PostHog
 * again. When a re-render can't reach PostHog this throws,
 * which leaves the last good page in place. With no key set, getSponsorStats()
 * returns null and the page leaves the section out rather than showing
 * invented or outdated figures.
 */

/** A number, the same number one period earlier, and its recent history. */
export interface Metric {
  current: number;
  previous: number;
  /** Weekly readings, oldest first, ending with `current`. */
  trend: number[];
}

export interface SponsorStats {
  /** Last 30 days vs. the 30 before. */
  uniqueVisitors: Metric;
  /** Last 30 days vs. the 30 before. */
  pageViews: Metric;
  /** Last 30 days vs. the 30 before. */
  sessions: Metric;
  /** Countries with at least one visitor, last 30 days vs. the 30 before. */
  countries: Metric;
  /** Average session length in seconds, last 30 days vs. the 30 before. */
  sessionDuration: Metric;
  /** Last 7 days vs. the 7 before. */
  weeklyActive: Metric;
  /**
   * Unique visitors in the 30 days up to each date, a week apart, oldest
   * first. Rolling windows rather than calendar months: tracking only started
   * on 6 Oct 2026, and the running month would always look like a drop.
   */
  visitorTrend: { date: string; visitors: number }[];
}

/** Keep in step with `revalidate` in app/[lang]/sponsor/page.tsx. */
const REFRESH_SECONDS = 21_600;
const REQUEST_TIMEOUT_MS = 45_000;
const DAY_MS = 86_400_000;

/** Days back from now at which each rolling window ends. 30 = prior period. */
const OFFSETS = [0, 7, 14, 21, 28, 30, 35] as const;
const TREND_OFFSETS = [35, 28, 21, 14, 7, 0] as const;
const LOOKBACK_DAYS = 35 + 30;

/** Real traffic only: no localhost or previews, no internal users. */
const PAGEVIEWS = `event = '$pageview'
  AND properties.$host IN ('nyxui.com', 'www.nyxui.com')
  AND {filters}`;

/**
 * `views` is PostHog's own `$pageview` count, so it matches the dashboard. The
 * site currently sends two of them per landing (the `loaded` callback and
 * PageviewTracker in posthog-provider.tsx both fire), so expect this number to
 * drop if that is ever fixed.
 */
const ROLLING_QUERY = `
SELECT
  days_back,
  uniqIf(person_id, age < (days_back + 30) * 86400) AS visitors,
  countIf(age < (days_back + 30) * 86400) AS views,
  uniqIf(person_id, age < (days_back + 7) * 86400) AS weekly,
  uniqIf(country, country != '' AND age < (days_back + 30) * 86400) AS countries
FROM (
  SELECT
    person_id,
    ifNull(toString(properties.$geoip_country_code), '') AS country,
    dateDiff('second', timestamp, now()) AS age,
    arrayJoin([${OFFSETS.join(", ")}]) AS days_back
  FROM events
  WHERE ${PAGEVIEWS}
    AND timestamp >= now() - toIntervalDay(${LOOKBACK_DAYS})
    AND timestamp <= now()
)
WHERE age >= days_back * 86400
GROUP BY days_back`;

const SESSIONS_QUERY = `
SELECT
  days_back,
  avg(duration) AS duration,
  count() AS total
FROM (
  SELECT
    session_id,
    duration,
    age,
    arrayJoin([${OFFSETS.join(", ")}]) AS days_back
  FROM (
    SELECT
      properties.$session_id AS session_id,
      any(session.$session_duration) AS duration,
      dateDiff('second', min(timestamp), now()) AS age
    FROM events
    WHERE ${PAGEVIEWS}
      AND timestamp >= now() - toIntervalDay(${LOOKBACK_DAYS})
      AND timestamp <= now()
    GROUP BY session_id
  )
)
WHERE age >= days_back * 86400 AND age < (days_back + 30) * 86400
GROUP BY days_back`;

interface Credentials {
  apiKey: string;
  projectId: string;
}

function getCredentials(): Credentials | null {
  const apiKey = process.env.POSTHOG_PERSONAL_API_KEY;
  const projectId = process.env.POSTHOG_PROJECT_ID;
  return apiKey && projectId ? { apiKey, projectId } : null;
}

/** Queries go to the app host (us.posthog.com), not ingestion (us.i.…). */
function getApiHost(): string {
  const host =
    process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";
  return host.replace(".i.posthog.com", ".posthog.com").replace(/\/$/, "");
}

async function runQuery(
  { apiKey, projectId }: Credentials,
  name: string,
  query: string,
): Promise<unknown[][]> {
  const res = await fetch(
    `${getApiHost()}/api/projects/${encodeURIComponent(projectId)}/query/`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        query: {
          kind: "HogQLQuery",
          query,
          filters: { filterTestAccounts: true },
        },
      }),
      // Not "no-store": that would turn the whole page dynamic, and a PostHog
      // outage would then reach visitors as a 500.
      next: { revalidate: REFRESH_SECONDS },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    },
  );
  if (!res.ok) {
    const detail = (await res.text()).slice(0, 300);
    throw new Error(`PostHog ${name} failed with ${res.status}: ${detail}`);
  }
  const data: unknown = await res.json();
  if (
    typeof data !== "object" ||
    data === null ||
    !("results" in data) ||
    !Array.isArray(data.results) ||
    !data.results.every(Array.isArray)
  ) {
    throw new Error(`PostHog ${name} returned no results`);
  }
  return data.results;
}

function toNumber(value: unknown): number {
  const n = Number(value ?? 0);
  return Number.isFinite(n) ? n : 0;
}

/** Build a Metric from rows of `[days_back, ...values]`. */
function toMetric(
  rows: unknown[][],
  column: number,
  previousOffset: number,
): Metric {
  const at = (offset: number): number =>
    toNumber(rows.find((row) => toNumber(row[0]) === offset)?.[column]);
  return {
    current: at(0),
    previous: at(previousOffset),
    trend: TREND_OFFSETS.map(at),
  };
}

async function fetchSponsorStats(
  credentials: Credentials,
): Promise<SponsorStats> {
  const [rolling, sessions] = await Promise.all([
    runQuery(credentials, "sponsor-rolling", ROLLING_QUERY),
    runQuery(credentials, "sponsor-sessions", SESSIONS_QUERY),
  ]);

  const uniqueVisitors = toMetric(rolling, 1, 30);
  const sessionCount = toMetric(sessions, 2, 30);
  // Zero traffic means a broken query or tracking, not an empty site. Throwing
  // keeps the last good page up.
  if (uniqueVisitors.current === 0 || sessionCount.current === 0) {
    throw new Error("PostHog returned no traffic for the last 30 days");
  }

  return {
    uniqueVisitors,
    pageViews: toMetric(rolling, 2, 30),
    weeklyActive: toMetric(rolling, 3, 7),
    countries: toMetric(rolling, 4, 30),
    sessions: sessionCount,
    sessionDuration: toMetric(sessions, 1, 30),
    visitorTrend: TREND_OFFSETS.map((offset, i) => ({
      date: new Date(Date.now() - offset * DAY_MS).toISOString(),
      visitors: uniqueVisitors.trend[i],
    })),
  };
}

/** The numbers for /sponsor, or null when there are none to show. */
export async function getSponsorStats(): Promise<SponsorStats | null> {
  const credentials = getCredentials();
  if (!credentials) return null;
  try {
    return await fetchSponsorStats(credentials);
  } catch (error) {
    // A PostHog hiccup must not fail a deploy or break local dev. The next
    // re-render picks the numbers up.
    if (
      process.env.NEXT_PHASE === "phase-production-build" ||
      process.env.NODE_ENV !== "production"
    ) {
      console.error("[sponsor-stats]", error);
      return null;
    }
    throw error;
  }
}
