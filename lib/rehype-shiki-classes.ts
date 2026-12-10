import { visit } from "unist-util-visit";
import type { UnistNode, UnistTree } from "@/types/unist";

/**
 * Shrinks rehype-pretty-code output by replacing per-token inline styles
 * with short class names.
 *
 * Dual-theme highlighting gives every token
 * `style="--shiki-dark:#79C0FF;--shiki-light:#0550AE"`. Compiled to MDX,
 * that becomes a style object on ~106k spans: over 6 MB of the docs
 * collection. All of it ships inside the Cloudflare Worker, and the Worker's
 * size is what makes cold starts slow.
 *
 * The two themes produce only a handful of colour pairs, so:
 * - a token in the block's default colours drops its style. It inherits the
 *   `--shiki-*` variables from the <pre>, which already sets them;
 * - a token in a known pair gets a class from SHIKI_TOKEN_CLASSES. The
 *   matching `.sk-*` rules in app/globals.css set the same variables;
 * - anything else (a new theme colour, italics) keeps its inline style, so
 *   nothing renders wrong if the palette changes. Add the pair here and in
 *   globals.css to shrink it too.
 */
export const SHIKI_TOKEN_CLASSES: Record<string, string> = {
  "#ff4f11 #cf222e": "sk-1",
  "#79c0ff #0550ae": "sk-2",
  "#a5d6ff #0a3069": "sk-3",
  "#7ee787 #116329": "sk-4",
  "#d2a8ff #8250df": "sk-5",
  "#ffa657 #953800": "sk-6",
  "#8b949e #6e7781": "sk-7",
  "#e6edf3 #1f2328": "sk-8",
};

const TOKEN_STYLE =
  /^\s*--shiki-dark:\s*(#[0-9a-f]+)\s*;\s*--shiki-light:\s*(#[0-9a-f]+)\s*;?\s*$/i;
const PRE_DARK = /--shiki-dark:\s*(#[0-9a-f]+)/i;
const PRE_LIGHT = /--shiki-light:\s*(#[0-9a-f]+)/i;

function styleOf(node: UnistNode): string | null {
  const style = node.properties?.style;
  return typeof style === "string" ? style : null;
}

export function rehypeShikiClasses(): (tree: UnistTree) => void {
  return (tree: UnistTree): void => {
    visit(tree, (pre: UnistNode) => {
      if (pre.type !== "element" || pre.tagName !== "pre") return;
      const preStyle = styleOf(pre) ?? "";
      const dark = preStyle.match(PRE_DARK)?.[1]?.toLowerCase();
      const light = preStyle.match(PRE_LIGHT)?.[1]?.toLowerCase();
      const fallback = dark && light ? `${dark} ${light}` : null;

      visit(pre, (span: UnistNode) => {
        if (span.type !== "element" || span.tagName !== "span") return;
        const props = span.properties;
        if (!props) return;
        const match = styleOf(span)?.match(TOKEN_STYLE);
        if (!match) return;
        const pair = `${match[1]} ${match[2]}`.toLowerCase();

        if (pair === fallback) {
          delete props.style;
          return;
        }
        const className = SHIKI_TOKEN_CLASSES[pair];
        if (!className) return;
        delete props.style;
        const existing = props.className;
        props.className = Array.isArray(existing)
          ? [...existing, className]
          : [className];
      });
    });
  };
}
