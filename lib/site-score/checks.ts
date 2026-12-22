import { DomUtils } from "htmlparser2";
import {
  blend,
  contrast,
  distinctColors,
  parseColor,
  toHex,
  type Rgba,
} from "./color";
import { splitTop } from "./css";
import type { Element, Page } from "./page";
import type { CheckStatus, ScoreCategory } from "./types";

interface Finding {
  status: CheckStatus;
  title: string;
  detail: string;
  fix?: string;
}

export interface Check {
  id: string;
  category: ScoreCategory;
  /** Relative importance. */
  weight: number;
  skill?: string;
  /** Null when the page gives too little to judge, so it doesn't count. */
  run: (page: Page) => Finding | null;
}

const byLimits = (n: number, pass: number, warn: number): CheckStatus =>
  n <= pass ? "pass" : n <= warn ? "warn" : "fail";

const list = (items: string[], max = 6): string =>
  items.length > max
    ? `${items.slice(0, max).join(", ")} and ${items.length - max} more`
    : items.join(", ");

const plural = (n: number, one: string, many = `${one}s`): string =>
  `${n} ${n === 1 ? one : many}`;

const named = (page: Page, ...names: string[]): Element[] =>
  page.elements.filter((e) => names.includes(e.name));

const attr = (e: Element, name: string): string =>
  (e.attribs[name] ?? "").trim();

function isHidden(element: Element): boolean {
  for (let node: Element | null = element; node; ) {
    if (
      node.attribs &&
      ("hidden" in node.attribs ||
        node.attribs["aria-hidden"] === "true" ||
        /display:\s*none/.test(node.attribs.style ?? ""))
    )
      return true;
    node = (node.parent as Element | null) ?? null;
  }
  return false;
}

/** The name a screen reader would find, from text, labels or image alts. */
function hasName(element: Element): boolean {
  if (
    attr(element, "aria-label") ||
    attr(element, "aria-labelledby") ||
    attr(element, "title")
  )
    return true;
  if (DomUtils.textContent(element).trim()) return true;
  return DomUtils.getElementsByTagName("*", element.children, true).some(
    (child) =>
      attr(child, "alt") ||
      attr(child, "aria-label") ||
      (child.name === "title" && DomUtils.textContent(child).trim()),
  );
}

/** Values of a property across the CSS the page uses, outside media queries. */
function valuesOf(page: Page, ...properties: string[]): string[] {
  return page.used
    .filter((rule) => !rule.conditional)
    .flatMap((rule) => rule.declarations)
    .filter(([property]) => properties.includes(property))
    .map(([, raw]) => page.value(raw))
    .filter((v): v is string => v !== null);
}

const unique = (numbers: number[]): number[] =>
  [...new Set(numbers.map((n) => Math.round(n * 2) / 2))].sort((a, b) => a - b);

function fontSizes(page: Page): number[] {
  return unique(
    valuesOf(page, "font-size")
      .map((v) => page.px(v))
      .filter((n): n is number => n !== null && n >= 6 && n <= 200),
  );
}

const GENERIC_FONT =
  /^(inherit|initial|unset|revert|serif|sans-serif|monospace|cursive|system-ui|ui-[\w-]+|-apple-system|blinkmacsystemfont|emoji|math)$/i;

/** Transition and animation times in ms, zero excluded. */
function milliseconds(value: string): number[] {
  return [...value.matchAll(/(?<![\w.-])(\d*\.?\d+)(ms|s)\b/g)].map(
    ([, n, unit]) => (unit === "s" ? +n * 1000 : +n),
  );
}

const LAYOUT_PROPERTIES = new Set(
  "width height top left right bottom margin margin-top margin-left margin-right margin-bottom padding padding-top padding-bottom padding-left padding-right".split(
    " ",
  ),
);

export const CHECKS: Check[] = [
  {
    id: "type-scale",
    category: "Typography",
    weight: 8,
    skill: "typography-system",
    run: (page) => {
      const sizes = fontSizes(page);
      if (sizes.length < 2) return null;
      const status = byLimits(sizes.length, 10, 15);
      return {
        status,
        title:
          status === "pass"
            ? "Font sizes follow a scale"
            : `${sizes.length} different font sizes`,
        detail: list(
          sizes.map((n) => `${n}px`),
          16,
        ),
        fix: "Settle on 6 to 8 sizes and map every piece of text to one of them.",
      };
    },
  },
  {
    id: "tiny-text",
    category: "Typography",
    weight: 5,
    skill: "typography-system",
    run: (page) => {
      const sizes = fontSizes(page);
      if (sizes.length < 2) return null;
      const small = sizes.filter((n) => n < 12);
      const smallest = small[0] ?? sizes[0];
      return {
        status: small.length === 0 ? "pass" : smallest >= 10 ? "warn" : "fail",
        title:
          small.length === 0
            ? "No text is too small to read"
            : `Text as small as ${smallest}px`,
        detail: small.length
          ? `Sizes under 12px: ${list(small.map((n) => `${n}px`))}`
          : `Smallest size is ${smallest}px`,
        fix: "Raise small labels to at least 12px. Use weight or color to make them quieter instead.",
      };
    },
  },
  {
    id: "font-families",
    category: "Typography",
    weight: 4,
    skill: "typography-system",
    run: (page) => {
      const families = new Set(
        valuesOf(page, "font-family")
          .map((v) => (splitTop(v, ",")[0] ?? "").replace(/["']/g, "").trim())
          .filter((name) => name && !GENERIC_FONT.test(name))
          // Icon fonts and generated fallbacks aren't typefaces.
          .filter((name) => !/icon|awesome|symbol|fallback|emoji/i.test(name))
          .map((name) => name.toLowerCase()),
      );
      if (families.size === 0) return null;
      const status = byLimits(families.size, 3, 4);
      return {
        status,
        title:
          status === "pass"
            ? `${plural(families.size, "typeface")}, used consistently`
            : `${families.size} typefaces on one page`,
        detail: list([...families]),
        fix: "Keep one typeface for headings, one for text, and a monospace if you show code.",
      };
    },
  },
  {
    id: "font-display",
    category: "Typography",
    weight: 3,
    skill: "typography-system",
    run: (page) => {
      const faces = page.sheet.fontFaces.filter((f) =>
        /url\(/.test(f.get("src") ?? ""),
      );
      if (faces.length === 0) return null;
      const blocking = faces.filter(
        (f) => !/^(swap|optional|fallback)$/.test(f.get("font-display") ?? ""),
      );
      const share = blocking.length / faces.length;
      return {
        status: share === 0 ? "pass" : share <= 0.5 ? "warn" : "fail",
        title:
          share === 0
            ? "Text shows while fonts load"
            : "Text is invisible while fonts load",
        detail:
          share === 0
            ? `All ${faces.length} font files set font-display`
            : `${blocking.length} of ${faces.length} font files hide text until they arrive (font-display is block or missing)`,
        fix: "Add font-display: swap to every @font-face rule.",
      };
    },
  },
  {
    id: "contrast",
    category: "Color",
    weight: 10,
    skill: "color-systems",
    run: (page) => {
      const poor = new Map<string, number>();
      let tested = 0;
      for (const element of page.elements) {
        const ownText = element.children.some(
          (n) =>
            n.type === "text" &&
            /\S/.test((n as unknown as { data: string }).data),
        );
        if (
          !ownText ||
          ["script", "style", "title", "option"].includes(element.name)
        )
          continue;
        if ("disabled" in element.attribs || isHidden(element)) continue;
        const style = page.styleOf(element);
        // Images and gradients behind the text can't be judged from CSS.
        const image = `${style.get("background-image") ?? ""} ${style.get("background") ?? ""}`;
        if (/gradient|url\(/.test(image)) continue;
        if (style.has("background-clip") || style.has("mix-blend-mode"))
          continue;
        const read = (raw: string | undefined): Rgba | null => {
          const resolved = raw === undefined ? null : page.value(raw);
          return resolved === null ? null : parseColor(resolved);
        };
        const back = read(
          style.get("background-color") ?? style.get("background"),
        );
        const front = read(style.get("color"));
        if (!back || !front || back.a < 1 || front.a < 0.1) continue;
        tested++;
        const ratio = contrast(blend(front, back), back);
        // 3 is the limit for large text; the size isn't always known.
        if (ratio < 4.5 && ratio > 1.05) {
          poor.set(
            `${toHex(blend(front, back))} on ${toHex(back)} (${ratio.toFixed(1)}:1)`,
            ratio,
          );
        }
      }
      if (tested === 0) return null;
      const worst = Math.min(...poor.values(), 21);
      const status = poor.size === 0 ? "pass" : worst < 3 ? "fail" : "warn";
      return {
        status,
        title:
          status === "pass"
            ? "Text stands out from its background"
            : `${plural(poor.size, "color pair")} too close to read easily`,
        detail:
          status === "pass"
            ? `Checked ${plural(tested, "element")} that set both text and background`
            : list(
                [...poor].sort((a, b) => a[1] - b[1]).map(([pair]) => pair),
                4,
              ),
        fix: "Darken or lighten the text until it reaches 4.5:1, or 3:1 for large headings.",
      };
    },
  },
  {
    id: "palette",
    category: "Color",
    weight: 6,
    skill: "color-systems",
    run: (page) => {
      const colors = distinctColors(
        valuesOf(
          page,
          "color",
          "background-color",
          "background",
          "border-color",
        )
          .map(parseColor)
          .filter((c): c is Rgba => c !== null),
      );
      if (colors.length < 3) return null;
      const status = byLimits(colors.length, 24, 36);
      return {
        status,
        title:
          status === "pass"
            ? "A controlled palette"
            : `${colors.length} clearly different colors`,
        detail: list(colors.map(toHex), 8),
        fix: "Define neutrals, one accent and the status colors as variables, then replace one-off values.",
      };
    },
  },
  {
    id: "dark-mode",
    category: "Color",
    weight: 2,
    skill: "dark-mode-polish",
    run: (page) => {
      if (page.sheet.rules.length < 20) return null;
      const found =
        /prefers-color-scheme/.test(page.allCss + page.scripts) ||
        /(\.dark\b|\[data-(theme|mode|color-mode|color-scheme)[^\]]*dark|light-dark\()/.test(
          page.allCss,
        );
      return {
        status: found ? "pass" : "warn",
        title: found ? "Supports light and dark" : "Only one color theme",
        detail: found
          ? "Found dark theme styles"
          : "No prefers-color-scheme rule or dark theme class",
        fix: "Add a second theme that follows the visitor's system setting.",
      };
    },
  },
  {
    id: "responsive",
    category: "Layout",
    weight: 7,
    skill: "spacing-and-layout",
    run: (page) => {
      const viewport = named(page, "meta").some(
        (m) =>
          attr(m, "name").toLowerCase() === "viewport" &&
          // initial-scale=1 alone implies the device width.
          /width\s*=\s*device-width|initial-scale\s*=\s*1/i.test(
            attr(m, "content"),
          ),
      );
      const adapts = /@media[^{]*(width|screen)|@container/i.test(page.allCss);
      return {
        status: viewport && adapts ? "pass" : viewport ? "warn" : "fail",
        title: !viewport
          ? "Phones get a shrunken desktop page"
          : adapts
            ? "Adapts to screen size"
            : "No layout changes for small screens",
        detail: !viewport
          ? "No viewport meta tag with width=device-width"
          : adapts
            ? "Viewport tag and responsive rules are in place"
            : "No width media queries or container queries in the CSS",
        fix: viewport
          ? "Add breakpoints so columns stack and spacing tightens on phones."
          : 'Add <meta name="viewport" content="width=device-width, initial-scale=1">.',
      };
    },
  },
  {
    id: "spacing-grid",
    category: "Layout",
    weight: 6,
    skill: "spacing-and-layout",
    run: (page) => {
      const sizes = valuesOf(
        page,
        "padding",
        "padding-top",
        "padding-bottom",
        "padding-left",
        "padding-right",
        "padding-inline",
        "padding-block",
        "margin",
        "margin-top",
        "margin-bottom",
        "gap",
        "row-gap",
        "column-gap",
      )
        .flatMap((v) => splitTop(v, " "))
        .map((v) => page.px(v))
        .filter((n): n is number => n !== null && Math.abs(n) >= 4);
      if (sizes.length < 12) return null;
      // A 5px grid is as deliberate as a 4px one, so take the better fit.
      const [off] = [2, 5]
        .map((step) => sizes.filter((n) => Math.abs(n) % step !== 0))
        .sort((a, b) => a.length - b.length);
      const share = off.length / sizes.length;
      const status = share <= 0.12 ? "pass" : share <= 0.3 ? "warn" : "fail";
      return {
        status,
        title:
          status === "pass"
            ? "Spacing sits on a grid"
            : `${Math.round(share * 100)}% of spacing is off the grid`,
        detail:
          off.length === 0
            ? `${sizes.length} values, all in regular steps`
            : `Off the grid: ${list(unique(off.map(Math.abs)).map((n) => `${n}px`))}`,
        fix: "Round paddings, margins and gaps to a 4px scale: 4, 8, 12, 16, 24, 32, 48.",
      };
    },
  },
  {
    id: "radii",
    category: "Layout",
    weight: 4,
    skill: "elevated-surfaces",
    run: (page) => {
      const radii = unique(
        valuesOf(page, "border-radius")
          .map((v) => page.px(splitTop(v, " ")[0] ?? ""))
          // Very large radii all mean "pill".
          .filter((n): n is number => n !== null && n > 0 && n < 100),
      );
      if (radii.length === 0) return null;
      const status = byLimits(radii.length, 7, 11);
      return {
        status,
        title:
          status === "pass"
            ? "Corner radii are consistent"
            : `${radii.length} different corner radii`,
        detail: list(
          radii.map((n) => `${n}px`),
          12,
        ),
        fix: "Pick three or four radii: small controls, cards, large panels, pills.",
      };
    },
  },
  {
    id: "image-size",
    category: "Layout",
    weight: 5,
    skill: "image-treatment",
    run: (page) => {
      const images = named(page, "img").filter((i) => !isHidden(i));
      if (images.length === 0) return null;
      const loose = images.filter((image) => {
        if (attr(image, "width") && attr(image, "height")) return false;
        const style = page.styleOf(image);
        const fixed = (name: string): boolean =>
          /\d/.test(style.get(name) ?? "") &&
          !/auto/.test(style.get(name) ?? "");
        return !(
          style.has("aspect-ratio") ||
          fixed("height") ||
          style.get("position") === "absolute"
        );
      });
      const share = loose.length / images.length;
      return {
        status: share <= 0.1 ? "pass" : share <= 0.5 ? "warn" : "fail",
        title:
          share <= 0.1
            ? "Images hold their space while loading"
            : "The page may jump as images load",
        detail: `${loose.length} of ${plural(images.length, "image")} have no set size`,
        fix: "Give every image a width and height, or an aspect-ratio.",
      };
    },
  },
  {
    id: "reduced-motion",
    category: "Motion",
    weight: 8,
    skill: "motion-design",
    run: (page) => {
      const animated = page.used.some((rule) =>
        rule.declarations.some(
          ([property, value]) =>
            /^animation(-name)?$/.test(property) && !/^none\b/.test(value),
        ),
      );
      if (!animated) return null;
      const respected = /prefers-reduced-motion/.test(
        page.allCss + page.scripts,
      );
      return {
        status: respected ? "pass" : "fail",
        title: respected
          ? "Respects reduced motion"
          : "Ignores people who turn motion off",
        detail: respected
          ? "Found a prefers-reduced-motion rule"
          : "The page animates but has no prefers-reduced-motion rule in its CSS",
        fix: "Wrap decorative animation in @media (prefers-reduced-motion: no-preference).",
      };
    },
  },
  {
    id: "transition-all",
    category: "Motion",
    weight: 4,
    skill: "micro-interactions",
    run: (page) => {
      const transitions = valuesOf(
        page,
        "transition",
        "transition-property",
      ).filter((v) => !/^(none|inherit|initial)/.test(v));
      if (transitions.length < 3) return null;
      const all = transitions.filter(
        (v) => /\ball\b/.test(v) || /^\.?\d[\d.]*m?s/.test(v),
      );
      const share = all.length / transitions.length;
      const status = share <= 0.15 ? "pass" : share <= 0.5 ? "warn" : "fail";
      return {
        status,
        title:
          status === "pass"
            ? "Transitions name what they animate"
            : "Transitions animate everything",
        detail: `${all.length} of ${transitions.length} transitions use "all"`,
        fix: "List the properties that should move, such as opacity, transform and background-color.",
      };
    },
  },
  {
    id: "slow-transitions",
    category: "Motion",
    weight: 4,
    skill: "micro-interactions",
    run: (page) => {
      const times = valuesOf(page, "transition", "transition-duration")
        .map((v) =>
          Math.max(0, ...splitTop(v, ",").map((p) => milliseconds(p)[0] ?? 0)),
        )
        .filter((ms) => ms > 1);
      if (times.length < 3) return null;
      const slow = times.filter((ms) => ms > 500);
      const share = slow.length / times.length;
      const status = share <= 0.2 ? "pass" : share <= 0.5 ? "warn" : "fail";
      return {
        status,
        title:
          status === "pass"
            ? "The interface responds quickly"
            : "Controls feel slow to respond",
        detail: slow.length
          ? `${slow.length} of ${times.length} transitions run over 500ms`
          : `All ${times.length} transitions finish within 500ms`,
        fix: "Keep hover and press feedback between 120 and 250ms.",
      };
    },
  },
  {
    id: "layout-animation",
    category: "Motion",
    weight: 4,
    skill: "animation-performance",
    run: (page) => {
      const names = new Set(
        valuesOf(page, "animation", "animation-name").flatMap((v) =>
          v.split(/[\s,]+/),
        ),
      );
      const running = [...page.sheet.keyframes].filter(([name]) =>
        names.has(name),
      );
      if (running.length === 0) return null;
      const heavy = running.filter(([, props]) =>
        [...props].some((p) => LAYOUT_PROPERTIES.has(p)),
      );
      return {
        status:
          heavy.length === 0
            ? "pass"
            : heavy.length / running.length <= 0.34
              ? "warn"
              : "fail",
        title:
          heavy.length === 0
            ? "Animations stay smooth"
            : "Some animations force the page to re-layout",
        detail: heavy.length
          ? `Moves size or position: ${list(
              heavy.map(([name]) => name),
              4,
            )}`
          : `${plural(running.length, "animation")} checked`,
        fix: "Animate transform and opacity instead of width, height, top or left.",
      };
    },
  },
  {
    id: "alt-text",
    category: "Accessibility",
    weight: 6,
    skill: "accessible-components",
    run: (page) => {
      const images = named(page, "img").filter((i) => !isHidden(i));
      if (images.length === 0) return null;
      const missing = images.filter(
        (i) =>
          !("alt" in i.attribs) &&
          !attr(i, "aria-label") &&
          !attr(i, "aria-labelledby") &&
          !["none", "presentation"].includes(attr(i, "role")),
      );
      return {
        status:
          missing.length === 0
            ? "pass"
            : missing.length / images.length <= 0.2
              ? "warn"
              : "fail",
        title: missing.length
          ? `${plural(missing.length, "image")} without alt text`
          : "Every image has alt text",
        detail: `${images.length - missing.length} of ${images.length} images are described`,
        fix: 'Describe meaningful images, and use alt="" for decorative ones.',
      };
    },
  },
  {
    id: "names",
    category: "Accessibility",
    weight: 7,
    skill: "accessible-components",
    run: (page) => {
      const controls = named(page, "button", "a").filter(
        (e) => (e.name === "button" || attr(e, "href")) && !isHidden(e),
      );
      if (controls.length === 0) return null;
      const unnamed = controls.filter((e) => !hasName(e));
      const links = unnamed.filter((e) => e.name === "a").length;
      return {
        status:
          unnamed.length === 0
            ? "pass"
            : unnamed.length / controls.length <= 0.05
              ? "warn"
              : "fail",
        title: unnamed.length
          ? `${plural(unnamed.length, "control")} with no name`
          : "Buttons and links are named",
        detail: unnamed.length
          ? `${[
              unnamed.length > links &&
                plural(unnamed.length - links, "button"),
              links > 0 && plural(links, "link"),
            ]
              .filter(Boolean)
              .join(" and ")} that screen readers can't announce`
          : `${plural(controls.length, "control")} checked`,
        fix: "Add an aria-label to every icon-only button and link.",
      };
    },
  },
  {
    id: "labels",
    category: "Accessibility",
    weight: 4,
    skill: "forms-and-inputs",
    run: (page) => {
      const fields = named(page, "input", "select", "textarea").filter(
        (e) =>
          !/^(hidden|submit|button|reset|image)$/i.test(attr(e, "type")) &&
          !isHidden(e),
      );
      if (fields.length === 0) return null;
      const labelled = new Set(named(page, "label").map((l) => attr(l, "for")));
      const bare = fields.filter((field) => {
        if (hasName(field)) return false;
        if (attr(field, "id") && labelled.has(attr(field, "id"))) return false;
        for (let p = field.parent; p; p = p.parent)
          if ((p as Element).name === "label") return false;
        return true;
      });
      return {
        status: bare.length === 0 ? "pass" : "fail",
        title: bare.length
          ? `${plural(bare.length, "form field")} without a label`
          : "Form fields are labelled",
        detail: `${fields.length - bare.length} of ${fields.length} fields have a label. A placeholder doesn't count.`,
        fix: "Connect a <label> to each field, or add an aria-label.",
      };
    },
  },
  {
    id: "focus",
    category: "Accessibility",
    weight: 6,
    skill: "accessible-components",
    run: (page) => {
      if (page.sheet.rules.length < 20) return null;
      const visible = /:focus-visible/.test(page.allCss);
      const removed = page.sheet.rules.some(
        (rule) =>
          rule.selectors.some((s) => /:focus(?!-visible|-within)/.test(s)) &&
          rule.declarations.some(
            ([p, v]) =>
              /^outline(-style|-width)?$/.test(p) && /^(none|0)/.test(v),
          ),
      );
      if (!visible && !removed) return null;
      return {
        status: visible ? "pass" : "fail",
        title: visible
          ? "Keyboard focus is styled"
          : "Keyboard focus is hidden",
        detail: visible
          ? "Found :focus-visible styles"
          : "Focus outlines are removed and nothing replaces them",
        fix: "Style :focus-visible with a clear 2px ring.",
      };
    },
  },
  {
    id: "headings",
    category: "Accessibility",
    weight: 4,
    skill: "landing-page-composition",
    run: (page) => {
      const levels = named(page, "h1", "h2", "h3", "h4", "h5", "h6").map((h) =>
        Number(h.name[1]),
      );
      if (levels.length === 0 && page.text.length < 400) return null;
      const tops = levels.filter((l) => l === 1).length;
      const skips = levels.filter(
        (l, i) => i > 0 && l > levels[i - 1] + 1,
      ).length;
      return {
        status: tops === 0 ? "fail" : tops > 1 || skips > 0 ? "warn" : "pass",
        title:
          tops === 0
            ? "No main heading"
            : tops > 1
              ? `${tops} main headings`
              : skips > 0
                ? "Heading levels are skipped"
                : "Headings are in order",
        detail: `${plural(levels.length, "heading")}, ${tops} at the top level, ${plural(skips, "skipped level")}`,
        fix: "Use one h1 for the page, then h2 and h3 without jumping a level.",
      };
    },
  },
  {
    id: "zoom",
    category: "Accessibility",
    weight: 4,
    skill: "accessible-components",
    run: (page) => {
      const content = named(page, "meta")
        .filter((m) => attr(m, "name").toLowerCase() === "viewport")
        .map((m) => attr(m, "content"))
        .join(",");
      if (!content) return null;
      const blocked =
        /user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0*)?\s*(,|$)/i.test(
          content,
        );
      return {
        status: blocked ? "fail" : "pass",
        title: blocked ? "Pinch zoom is turned off" : "Visitors can zoom in",
        detail: `Viewport: ${content}`,
        fix: "Remove user-scalable=no and maximum-scale from the viewport tag.",
      };
    },
  },
  {
    id: "language",
    category: "Accessibility",
    weight: 2,
    skill: "accessible-components",
    run: (page) => {
      const lang = attr(named(page, "html")[0] ?? page.elements[0], "lang");
      return {
        status: lang ? "pass" : "fail",
        title: lang
          ? "The page states its language"
          : "The page has no language set",
        detail: lang ? `lang="${lang}"` : "The html tag has no lang attribute",
        fix: 'Add the language to the html tag, such as lang="en".',
      };
    },
  },
  {
    id: "share-card",
    category: "Polish",
    weight: 5,
    run: (page) => {
      const has = (name: string): boolean =>
        named(page, "meta").some(
          (m) =>
            [attr(m, "property"), attr(m, "name")].includes(name) &&
            attr(m, "content"),
        );
      const image = has("og:image") || has("twitter:image");
      const title = has("og:title") || has("twitter:title");
      return {
        status: image && title ? "pass" : image || title ? "warn" : "fail",
        title:
          image && title
            ? "Links to it look good when shared"
            : "Shared links look plain",
        detail:
          image && title
            ? "Has a share image and title"
            : `Missing ${[!image && "a share image", !title && "a share title"].filter(Boolean).join(" and ")}`,
        fix: "Add og:title and a 1200×630 og:image.",
      };
    },
  },
  {
    id: "search-text",
    category: "Polish",
    weight: 4,
    run: (page) => {
      const title = DomUtils.textContent(
        named(page, "title").find(
          (t) => (t.parent as Element | null)?.name !== "svg",
        ) ?? [],
      ).trim();
      const description = attr(
        named(page, "meta").find(
          (m) => attr(m, "name").toLowerCase() === "description",
        ) ?? page.elements[0],
        "content",
      );
      const problems = [
        !title && "no title",
        title.length > 70 && `the title is ${title.length} characters`,
        !description && "no description",
      ].filter((p): p is string => Boolean(p));
      return {
        status:
          problems.length === 0
            ? "pass"
            : !title || problems.length > 1
              ? "fail"
              : "warn",
        title: problems.length
          ? "Weak title or description in search"
          : "Clear title and description",
        detail: problems.length ? `Found ${list(problems)}` : title,
        fix: "Write a title under 60 characters and a one-sentence description.",
      };
    },
  },
  {
    id: "icon",
    category: "Polish",
    weight: 2,
    run: (page) => {
      const icon = named(page, "link").some((l) =>
        /\bicon\b/i.test(attr(l, "rel")),
      );
      return {
        status: icon ? "pass" : "warn",
        title: icon ? "Has a browser tab icon" : "No tab icon declared",
        detail: icon
          ? "Found an icon link"
          : 'No <link rel="icon"> in the page',
        fix: "Add an SVG or PNG icon so the tab is easy to spot.",
      };
    },
  },
];
