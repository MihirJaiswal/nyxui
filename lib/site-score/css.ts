/**
 * A small CSS reader: enough to know which declarations a page uses and what
 * they resolve to. It is not a browser, so callers skip what it can't resolve
 * rather than guess.
 */

export interface CssRule {
  /** Fully resolved selectors, nesting applied. */
  selectors: string[];
  /** Enclosing at-rules, outermost first, e.g. "@media (hover: hover)". */
  at: string[];
  declarations: [property: string, value: string][];
  order: number;
}

export interface Stylesheet {
  rules: CssRule[];
  /** Properties animated inside each @keyframes. */
  keyframes: Map<string, Set<string>>;
  fontFaces: Map<string, string>[];
}

interface Frame {
  kind: "rule" | "at" | "keyframes" | "font-face";
  prelude: string;
  selectors: string[];
  at: string[];
  declarations: [string, string][];
  order: number;
}

/** Splits on `separator`, ignoring separators inside brackets and strings. */
export function splitTop(text: string, separator: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let quote = "";
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === "\\") i++;
    else if (quote) quote = c === quote ? "" : quote;
    else if (c === '"' || c === "'") quote = c;
    else if (c === "(" || c === "[") depth++;
    else if (c === ")" || c === "]") depth--;
    else if (c === separator && depth === 0) {
      out.push(text.slice(start, i).trim());
      start = i + 1;
    }
  }
  out.push(text.slice(start).trim());
  return out.filter(Boolean);
}

function nest(parents: string[], selectors: string[]): string[] {
  if (parents.length === 0) return selectors;
  return parents.flatMap((parent) =>
    selectors.map((selector) =>
      selector.includes("&")
        ? selector.replaceAll("&", parent)
        : `${parent} ${selector}`,
    ),
  );
}

/** Parses each sheet on its own, so one broken file can't swallow the next. */
export function parseSheets(sources: string[]): Stylesheet {
  const all: Stylesheet = { rules: [], keyframes: new Map(), fontFaces: [] };
  let offset = 0;
  for (const source of sources) {
    const sheet = parseCss(source);
    let last = 0;
    for (const rule of sheet.rules) {
      last = Math.max(last, rule.order);
      all.rules.push({ ...rule, order: rule.order + offset });
    }
    offset += last + 1;
    for (const [name, props] of sheet.keyframes) all.keyframes.set(name, props);
    all.fontFaces.push(...sheet.fontFaces);
  }
  return all;
}

export function parseCss(source: string): Stylesheet {
  const css = source.replace(/\/\*[\s\S]*?\*\//g, "");
  const sheet: Stylesheet = { rules: [], keyframes: new Map(), fontFaces: [] };
  const stack: Frame[] = [];
  let buffer = "";
  let depth = 0;
  let quote = "";
  let order = 0;

  const declare = (): void => {
    const text = buffer.trim();
    buffer = "";
    const frame = stack.at(-1);
    const colon = text.indexOf(":");
    if (!frame || colon < 1 || text.startsWith("@")) return;
    frame.declarations.push([
      text.slice(0, colon).trim().toLowerCase(),
      text
        .slice(colon + 1)
        .replace(/!important\s*$/i, "")
        .trim(),
    ]);
  };

  for (let i = 0; i < css.length; i++) {
    const c = css[i];
    if (c === "\\") {
      buffer += c + (css[++i] ?? "");
    } else if (quote) {
      if (c === quote) quote = "";
      buffer += c;
    } else if (c === '"' || c === "'") {
      quote = c;
      buffer += c;
    } else if (c === "(") {
      depth++;
      buffer += c;
    } else if (c === ")") {
      depth = Math.max(0, depth - 1);
      buffer += c;
    } else if (depth > 0) {
      buffer += c;
    } else if (c === ";") {
      declare();
    } else if (c === "{") {
      const prelude = buffer.trim();
      buffer = "";
      const parent = stack.at(-1);
      const at = parent?.at ?? [];
      const inherited = parent?.selectors ?? [];
      const base = {
        prelude,
        declarations: [] as [string, string][],
        order: order++,
      };
      if (/^@(-\w+-)?keyframes/i.test(prelude)) {
        stack.push({ ...base, kind: "keyframes", selectors: [], at });
      } else if (/^@font-face/i.test(prelude)) {
        stack.push({ ...base, kind: "font-face", selectors: [], at });
      } else if (prelude.startsWith("@")) {
        stack.push({
          ...base,
          kind: "at",
          selectors: inherited,
          at: [...at, prelude],
        });
      } else {
        const inKeyframes = stack.some((f) => f.kind === "keyframes");
        stack.push({
          ...base,
          kind: "rule",
          selectors: inKeyframes ? [] : nest(inherited, splitTop(prelude, ",")),
          at,
        });
      }
    } else if (c === "}") {
      declare();
      const frame = stack.pop();
      if (!frame) continue;
      const keyframes = stack.find((f) => f.kind === "keyframes");
      if (keyframes) {
        const name = keyframes.prelude.replace(/^@\S+\s+/, "").trim();
        const props = sheet.keyframes.get(name) ?? new Set<string>();
        for (const [property] of frame.declarations) props.add(property);
        sheet.keyframes.set(name, props);
      } else if (frame.kind === "font-face") {
        sheet.fontFaces.push(new Map(frame.declarations));
      } else if (frame.declarations.length > 0 && frame.selectors.length > 0) {
        sheet.rules.push({
          selectors: frame.selectors,
          at: frame.at,
          declarations: frame.declarations,
          order: frame.order,
        });
      }
    } else {
      buffer += c;
    }
  }
  return sheet;
}

export interface Compound {
  tag: string | null;
  classes: string[];
  ids: string[];
}

export interface Selector {
  compounds: Compound[];
  /** Has :hover, ::before, [attr] or anything else that isn't tag/class/id. */
  conditional: boolean;
}

const unescape = (text: string): string =>
  text
    .replace(/\\([0-9a-f]{1,6})\s?/gi, (_, hex: string) => {
      const code = parseInt(hex, 16);
      return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : "";
    })
    .replace(/\\(.)/g, "$1");

const IDENT = "(?:\\\\[0-9a-fA-F]{1,6}\\s?|\\\\.|[\\w-]|[^\\x00-\\x7f])+";
const TOKEN = new RegExp(`([.#])(${IDENT})|(${IDENT})|(\\*)`, "g");

export function readSelector(text: string): Selector {
  let conditional = false;
  let plain = "";
  // Drop pseudo-classes and attribute tests, remembering that they existed.
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === "\\") {
      plain += c + (text[++i] ?? "");
    } else if (c === ":" || c === "[") {
      conditional = true;
      if (c === "[") {
        while (i < text.length && text[i] !== "]") i++;
        continue;
      }
      while (/[:\w-]/.test(text[i + 1] ?? "")) i++;
      if (text[i + 1] === "(") {
        let open = 0;
        do {
          i++;
          if (text[i] === "\\") i++;
          else if (text[i] === "(") open++;
          else if (text[i] === ")") open--;
        } while (open > 0 && i < text.length);
      }
    } else {
      plain += c;
    }
  }
  const compounds = plain
    .split(
      /(?<!\\[0-9a-fA-F]{1,6})\s*(?<!\\)[>+~]\s*|(?<!\\[0-9a-fA-F]{1,6})\s+/,
    )
    .filter(Boolean)
    .map((part) => {
      const compound: Compound = { tag: null, classes: [], ids: [] };
      for (const [, mark, name, tag] of part.matchAll(TOKEN)) {
        if (mark === ".") compound.classes.push(unescape(name));
        else if (mark === "#") compound.ids.push(unescape(name));
        else if (tag) compound.tag = tag.toLowerCase();
      }
      return compound;
    });
  return { compounds, conditional };
}

/** Replaces var() using `vars`. Null when something is undefined. */
export function resolveVars(
  value: string,
  vars: ReadonlyMap<string, string>,
  depth = 0,
): string | null {
  const start = value.indexOf("var(");
  if (start === -1) return value;
  if (depth > 12) return null;
  let open = 0;
  let end = start + 3;
  do {
    if (value[end] === "(") open++;
    else if (value[end] === ")") open--;
    end++;
  } while (open > 0 && end < value.length);
  const inner = value.slice(start + 4, end - 1);
  const comma = inner.indexOf(",");
  const name = (comma === -1 ? inner : inner.slice(0, comma)).trim();
  const fallback = comma === -1 ? null : inner.slice(comma + 1).trim();
  const found = vars.get(name) ?? fallback;
  if (found === null) return null;
  return resolveVars(
    value.slice(0, start) + found + value.slice(end),
    vars,
    depth + 1,
  );
}

/** Pixels for an absolute length, simple calc() included. Null if relative. */
export function toPx(value: string, rootSize: number): number | null {
  let text = value.trim().toLowerCase();
  const limits = text.match(/^(clamp|min|max)\(([\s\S]*)\)$/);
  if (limits) {
    const parts = splitTop(limits[2], ",").map((v) => toPx(v, rootSize));
    // The upper end is what most screens show.
    return limits[1] === "max" ? null : (parts.at(-1) ?? null);
  }
  text = text
    .replace(/calc\(/g, "(")
    .replace(/(\d*\.?\d+)rem/g, (_, n: string) => String(+n * rootSize))
    .replace(/(\d*\.?\d+)px/g, "$1");
  if (!/^[\d.\s+*/()-]+$/.test(text) || !/\d/.test(text)) return null;
  const tokens = text.match(/\d*\.?\d+|[+*/()-]/g) ?? [];
  let at = 0;
  const factor = (): number => {
    const token = tokens[at++];
    if (token === "(") {
      const inner = sum();
      at++;
      return inner;
    }
    if (token === "-") return -factor();
    if (token === "+") return factor();
    return Number(token);
  };
  const product = (): number => {
    let total = factor();
    while (tokens[at] === "*" || tokens[at] === "/") {
      total = tokens[at++] === "*" ? total * factor() : total / factor();
    }
    return total;
  };
  const sum = (): number => {
    let total = product();
    while (tokens[at] === "+" || tokens[at] === "-") {
      total = tokens[at++] === "+" ? total + product() : total - product();
    }
    return total;
  };
  const result = sum();
  return Number.isFinite(result) ? Math.round(result * 100) / 100 : null;
}
