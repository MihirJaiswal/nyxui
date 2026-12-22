import { DomUtils, parseDocument } from "htmlparser2";
import {
  parseSheets,
  readSelector,
  resolveVars,
  toPx,
  type Compound,
  type CssRule,
  type Selector,
  type Stylesheet,
} from "./css";

type Element = ReturnType<typeof DomUtils.getElementsByTagName>[number];

export interface UsedRule extends CssRule {
  parsed: Selector[];
  /** Inside @media or @container, so it may not apply. */
  conditional: boolean;
}

export interface Page {
  elements: Element[];
  sheet: Stylesheet;
  /** Rules whose tags, classes and ids all exist in the page. */
  used: UsedRule[];
  rootSize: number;
  /** A declaration's value with variables filled in. */
  value: (raw: string) => string | null;
  px: (raw: string) => number | null;
  /** Declarations an element gets from simple selectors and inline style. */
  styleOf: (element: Element) => Map<string, string>;
  text: string;
  allCss: string;
  scripts: string;
}

export type { Element };

const classesOf = (element: Element): string[] =>
  (element.attribs.class ?? "").split(/\s+/).filter(Boolean);

function matches(compound: Compound, element: Element): boolean {
  if (compound.tag && compound.tag !== element.name) return false;
  if (compound.ids.some((id) => element.attribs.id !== id)) return false;
  if (compound.classes.length === 0) return true;
  const own = classesOf(element);
  return compound.classes.every((name) => own.includes(name));
}

export function buildPage(html: string, css: string[]): Page {
  const document = parseDocument(html);
  const elements = DomUtils.getElementsByTagName("*", document, true);
  const allCss = css.join("\n");
  const sheet = parseSheets(css);

  const classes = new Set(elements.flatMap(classesOf));
  const ids = new Set(elements.map((e) => e.attribs.id).filter(Boolean));
  const tags = new Set(elements.map((e) => e.name));
  const inPage = ({ compounds }: Selector): boolean =>
    compounds.length > 0 &&
    compounds.every(
      (c) =>
        (!c.tag || tags.has(c.tag)) &&
        c.classes.every((name) => classes.has(name)) &&
        c.ids.every((id) => ids.has(id)),
    );

  const root = elements.find((e) => e.name === "html");
  const used: UsedRule[] = [];
  const vars = new Map<string, string>();
  let rootSize = 16;

  for (const rule of sheet.rules) {
    const conditional = rule.at.some((at) => /^@(media|container)/i.test(at));
    const parsed = rule.selectors.map(readSelector);
    // Variables on the root, including a theme class the root already has.
    const onRoot = rule.selectors.some((selector, i) => {
      if (/^(:root|:host|html|body|\*)$/.test(selector.trim())) return true;
      const { compounds, conditional: test } = parsed[i];
      return (
        !test &&
        root !== undefined &&
        compounds.length === 1 &&
        compounds[0].classes.length > 0 &&
        matches(compounds[0], root)
      );
    });
    if (onRoot && !conditional) {
      for (const [property, value] of rule.declarations) {
        if (property.startsWith("--")) vars.set(property, value);
        if (
          property === "font-size" &&
          rule.selectors.some((s) => /^(html|:root)$/.test(s.trim()))
        ) {
          const percent = value.match(/^([\d.]+)%$/);
          const size = percent ? (+percent[1] / 100) * 16 : toPx(value, 16);
          if (size && size >= 6 && size <= 24) rootSize = size;
        }
      }
    }
    const present = parsed.filter(inPage);
    if (present.length > 0)
      used.push({ ...rule, parsed: present, conditional });
  }

  const value = (raw: string): string | null => resolveVars(raw, vars);
  const px = (raw: string): number | null => {
    const resolved = value(raw);
    return resolved === null ? null : toPx(resolved, rootSize);
  };

  // Simple selectors, indexed by what an element must have to match them.
  interface Simple {
    compound: Compound;
    rule: UsedRule;
    weight: number;
  }
  const index = new Map<string, Simple[]>();
  for (const rule of used) {
    if (rule.conditional) continue;
    for (const { compounds, conditional } of rule.parsed) {
      if (conditional || compounds.length !== 1) continue;
      const [compound] = compounds;
      const key = compound.classes[0]
        ? `.${compound.classes[0]}`
        : (compound.tag ?? "*");
      const weight =
        compound.ids.length * 1e4 +
        compound.classes.length * 100 +
        (compound.tag ? 1 : 0);
      const list = index.get(key) ?? [];
      list.push({ compound, rule, weight });
      index.set(key, list);
    }
  }
  const styleOf = (element: Element): Map<string, string> => {
    const hits = ["*", element.name, ...classesOf(element).map((c) => `.${c}`)]
      .flatMap((key) => index.get(key) ?? [])
      .filter(({ compound }) => matches(compound, element))
      .sort((a, b) => a.weight - b.weight || a.rule.order - b.rule.order);
    const style = new Map<string, string>();
    for (const { rule } of hits)
      for (const [property, raw] of rule.declarations) style.set(property, raw);
    for (const part of (element.attribs.style ?? "").split(";")) {
      const colon = part.indexOf(":");
      if (colon > 0)
        style.set(
          part.slice(0, colon).trim().toLowerCase(),
          part.slice(colon + 1).trim(),
        );
    }
    return style;
  };

  const body = elements.find((e) => e.name === "body") ?? root;
  const hidden = new Set(["script", "style", "noscript", "template"]);
  const textOf = (nodes: Element["children"]): string =>
    nodes
      .map((node) =>
        node.type === "text"
          ? (node as unknown as { data: string }).data
          : "children" in node && !hidden.has((node as Element).name)
            ? textOf((node as Element).children)
            : "",
      )
      .join(" ");

  return {
    elements,
    sheet,
    used,
    rootSize,
    value,
    px,
    styleOf,
    text: body ? textOf(body.children).replace(/\s+/g, " ").trim() : "",
    allCss,
    scripts: elements
      .filter((e) => e.name === "script" && !e.attribs.src)
      .map((e) => DomUtils.textContent(e))
      .join("\n"),
  };
}
