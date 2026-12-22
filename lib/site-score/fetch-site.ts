import { DomUtils, parseDocument } from "htmlparser2";

/** A problem worth telling the visitor about, in words they can act on. */
export class ScanError extends Error {}

const MAX_HTML = 3_000_000;
const MAX_CSS = 4_000_000;
const MAX_SHEETS = 24;
const MAX_REDIRECTS = 5;
const TIMEOUT = 10_000;
const AGENT = "Mozilla/5.0 (compatible; SiteScore/1.0)";

/**
 * Turns what someone typed into a public web address. Private and local
 * hosts are refused; in production the Worker also only reaches public ones.
 */
export function parseSite(input: string): URL {
  const text = input.trim();
  let url: URL;
  try {
    url = new URL(
      /^[a-z][a-z\d+.-]*:\/\//i.test(text) ? text : `https://${text}`,
    );
  } catch {
    throw new ScanError("That doesn't look like a web address.");
  }
  const host = url.hostname.toLowerCase();
  const allowed =
    /^https?:$/.test(url.protocol) &&
    !url.port &&
    !url.username &&
    !url.password &&
    // A real domain: has a dot and doesn't end in a number, so no IPs.
    /^[a-z\d-]+(\.[a-z\d-]+)*\.[a-z][a-z\d-]*$/.test(host) &&
    !/\.(local|localhost|internal|intranet|lan|home|corp|test|invalid|onion|arpa)$/.test(
      host,
    );
  if (!allowed)
    throw new ScanError("Enter a public website, such as example.com.");
  url.hash = "";
  return url;
}

async function get(
  start: URL,
  accept: string,
  max: number,
): Promise<{ url: URL; text: string; type: string }> {
  let url = start;
  const signal = AbortSignal.timeout(TIMEOUT);
  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    const response = await fetch(url, {
      headers: { "User-Agent": AGENT, Accept: accept },
      redirect: "manual",
      cache: "no-store",
      signal,
    });
    const next = response.headers.get("location");
    if (response.status >= 300 && response.status < 400 && next) {
      await response.body?.cancel();
      url = parseSite(new URL(next, url).href);
      continue;
    }
    if (!response.ok) {
      await response.body?.cancel();
      throw new ScanError(
        [401, 403, 429, 503].includes(response.status)
          ? "That site blocks automated visits, so it can't be scored."
          : `That page answered with an error (${response.status}).`,
      );
    }
    return {
      url,
      text: await readText(response, max),
      type: response.headers.get("content-type") ?? "",
    };
  }
  throw new ScanError("That site redirects too many times.");
}

/** Reads at most `max` bytes, so a huge response can't exhaust memory. */
async function readText(response: Response, max: number): Promise<string> {
  const reader = response.body?.getReader();
  if (!reader) return "";
  const decoder = new TextDecoder();
  let size = 0;
  let text = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return text + decoder.decode();
    size += value.byteLength;
    text += decoder.decode(value, { stream: true });
    if (size > max) {
      await reader.cancel();
      return text;
    }
  }
}

/** Downloads a page and the stylesheets it links to. */
export async function fetchSite(
  input: string,
): Promise<{ url: string; html: string; css: string[] }> {
  const start = parseSite(input);
  let page;
  try {
    page = await get(start, "text/html", MAX_HTML);
  } catch (error) {
    if (error instanceof ScanError) throw error;
    throw new ScanError(
      error instanceof Error && error.name === "TimeoutError"
        ? "That site took too long to answer."
        : "Couldn't reach that site. Check the address.",
    );
  }
  if (page.type && !/html/i.test(page.type))
    throw new ScanError("That address isn't a web page.");
  if (
    /<title>\s*(just a moment|attention required|access denied)/i.test(
      page.text,
    )
  )
    throw new ScanError(
      "That site blocks automated visits, so it can't be scored.",
    );

  const document = parseDocument(page.text);
  const byTag = (name: string) =>
    DomUtils.getElementsByTagName(name, document, true);
  const base = new URL(byTag("base")[0]?.attribs.href ?? "", page.url);
  const sources = DomUtils.getElementsByTagName("*", document, true).filter(
    (e) =>
      e.name === "style" ||
      (e.name === "link" &&
        /\bstylesheet\b/i.test(e.attribs.rel ?? "") &&
        !/print/i.test(e.attribs.media ?? "") &&
        e.attribs.href),
  );

  const load = async (href: string, from: URL): Promise<string> => {
    try {
      const url = parseSite(new URL(href, from).href);
      const sheet = await get(url, "text/css", MAX_CSS / 4);
      return /html/i.test(sheet.type) ? "" : sheet.text;
    } catch {
      // One missing stylesheet shouldn't sink the scan.
      return "";
    }
  };
  const linked = sources.filter((e) => e.name === "link");
  const allowed = new Set(linked.slice(0, MAX_SHEETS));
  // Kept in page order, because later rules win.
  const parts = await Promise.all(
    sources.map((e) =>
      e.name === "style"
        ? DomUtils.textContent(e)
        : allowed.has(e)
          ? load(e.attribs.href, base)
          : "",
    ),
  );
  let room = MAX_CSS;
  const css = parts.filter((part) => (room -= part.length) > 0 && part.trim());
  if (linked.length > 0 && css.length === 0)
    throw new ScanError(
      "Couldn't load that site's styles, so it can't be scored.",
    );
  // Bot checks and apps drawn entirely in the browser both arrive empty.
  const words = page.text
    .replace(/^[\s\S]*?<body[^>]*>/i, "")
    .replace(/<(script|style|noscript)[\s\S]*?<\/\1>|<[^>]+>/gi, " ")
    .replace(/&nbsp;|\s+/g, " ")
    .trim();
  if (words.length < 40)
    throw new ScanError(
      "That page is blank until its JavaScript runs, so it can't be scored.",
    );
  return { url: page.url.href, html: page.text, css };
}
