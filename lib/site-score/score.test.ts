import assert from "node:assert/strict";
import test from "node:test";
import { contrast, parseColor, toHex } from "./color";
import { parseCss, readSelector, resolveVars, toPx } from "./css";
import { fetchSite, parseSite } from "./fetch-site";
import { scorePage } from "./score";
import type { CheckResult } from "./types";

const page = (body: string, head = ""): string =>
  `<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width, initial-scale=1"><title>T</title>${head}</head><body>${body}</body></html>`;

function check(id: string, html: string, css = ""): CheckResult | undefined {
  return scorePage(html, [css], "https://example.com/").checks.find(
    (c) => c.id === id,
  );
}

test("reads nested rules, escapes and at-rules", () => {
  const { rules } = parseCss(
    `.a{color:red;&:hover{@media (hover:hover){color:blue}}} @layer u{.md\\:p-1\\.5{padding:6px}} .b{background:url("data:x;{}")}`,
  );
  assert.deepEqual(
    rules.map((r) => [r.selectors[0], r.at.length]),
    [
      [".a:hover", 1],
      [".a", 0],
      [".md\\:p-1\\.5", 1],
      [".b", 0],
    ],
  );
  assert.deepEqual(readSelector(".md\\:p-1\\.5").compounds[0].classes, [
    "md:p-1.5",
  ]);
  assert.equal(readSelector("a > .b:not(.c) .d").compounds.length, 3);
});

test("a broken stylesheet doesn't affect the next one", () => {
  const score = scorePage(
    page(`<p class="x">Hi</p>`),
    ["@media print { .y { color: red", ".x{font-size:9px} p{font-size:16px}"],
    "https://example.com/",
  );
  assert.equal(score.checks.find((c) => c.id === "tiny-text")?.status, "fail");
});

test("resolves variables and lengths", () => {
  const vars = new Map([
    ["--s", "0.25rem"],
    ["--a", "var(--s)"],
    ["--loop", "var(--loop)"],
  ]);
  assert.equal(toPx(resolveVars("calc(var(--a) * 6)", vars) ?? "", 16), 24);
  assert.equal(toPx(resolveVars("var(--x, 12px)", vars) ?? "", 16), 12);
  assert.equal(resolveVars("var(--missing)", vars), null);
  assert.equal(resolveVars("var(--loop)", vars), null);
  assert.equal(toPx("clamp(1rem, 4vw, 3rem)", 16), 48);
  assert.equal(toPx("1.5em", 16), null);
});

test("converts colors", () => {
  const hex = (v: string): string =>
    toHex(parseColor(v) ?? { r: 9, g: 9, b: 9, a: 1 });
  assert.equal(hex("#fa0"), "#ffaa00");
  assert.equal(hex("rgb(255 79 17 / 50%)"), "#ff4f11");
  assert.equal(hex("hsl(120, 100%, 25%)"), "#008000");
  assert.equal(hex("oklch(1 0 0)"), "#ffffff");
  assert.equal(hex("oklch(0.6279 0.2577 29.23)"), "#ff0000");
  assert.equal(parseColor("color-mix(in srgb, red, blue)"), null);
  const [black, white] = [parseColor("#000"), parseColor("#fff")];
  assert.ok(black && white);
  assert.equal(Math.round(contrast(black, white)), 21);
});

test("unused CSS never counts against a page", () => {
  const css = `p{font-size:16px} .used{font-size:14px} .unused{font-size:7px}`;
  assert.equal(
    check("tiny-text", page(`<p class="used">Hi</p>`), css)?.status,
    "pass",
  );
});

test("finds unreadable text, and leaves gradients alone", () => {
  const css = `.bad{color:#999;background-color:#fff} .img{color:#999;background:linear-gradient(#fff,#eee)}`;
  assert.equal(
    check("contrast", page(`<a class="bad">Hi</a>`), css)?.status,
    "fail",
  );
  assert.equal(
    check("contrast", page(`<a class="img">Hi</a>`), css),
    undefined,
  );
});

test("motion needs a reduced-motion rule only when the page animates", () => {
  const spin = `@keyframes s{to{rotate:1turn}} .s{animation:s 1s}`;
  const html = page(`<i class="s"></i>`);
  assert.equal(check("reduced-motion", html, spin)?.status, "fail");
  assert.equal(
    check(
      "reduced-motion",
      html,
      `${spin} @media (prefers-reduced-motion:reduce){.s{animation:none}}`,
    )?.status,
    "pass",
  );
  assert.equal(check("reduced-motion", page("<p>Hi</p>"), spin), undefined);
});

test("accepts every valid way to name things", () => {
  const named = page(
    `<button aria-label="x"></button><button><svg><title>Close</title></svg></button><a href="/"><img alt="Home"></a><img aria-label="y"><img alt=""><label>Name <input></label><label for="e">E</label><input id="e">`,
  );
  for (const id of ["names", "alt-text", "labels"])
    assert.equal(check(id, named)?.status, "pass", id);
  const bare = page(
    `<button><svg></svg></button><img src="a"><input placeholder="p">`,
  );
  for (const id of ["names", "alt-text", "labels"])
    assert.equal(check(id, bare)?.status, "fail", id);
});

test("accepts 4px and 5px grids", () => {
  const css = (values: number[]): string =>
    values.map((v) => `p{padding:${v}px}`).join("");
  const run = (values: number[]) =>
    check("spacing-grid", page("<p>Hi</p>"), css(values))?.status;
  assert.equal(run([4, 8, 12, 16, 24, 32, 4, 8, 12, 16, 24, 32]), "pass");
  assert.equal(run([5, 10, 15, 25, 5, 10, 15, 25, 5, 15, 35, 45]), "pass");
  assert.equal(run([7, 11, 13, 17, 19, 23, 7, 11, 13, 17, 19, 23]), "fail");
});

test("lost points add up to what is missing from the score", () => {
  const result = scorePage(
    page("<img src=a><p>Hi</p>"),
    [],
    "https://www.example.com/",
  );
  const lost = result.checks.reduce((sum, c) => sum + c.lost, 0);
  assert.ok(Math.abs(100 - lost - result.score) <= 1);
  assert.equal(result.host, "example.com");
  assert.ok(
    result.checks.every((c) => (c.status === "pass") === (c.fix === "")),
  );
});

test("only accepts public websites", () => {
  assert.equal(parseSite("example.com/a#b").href, "https://example.com/a");
  for (const bad of [
    "",
    "hello",
    "localhost",
    "http://localhost:3000",
    "127.0.0.1",
    "http://2130706433",
    "http://[::1]/",
    "169.254.169.254",
    "http://0x7f.1",
    "example.com:8080",
    "https://a:b@example.com",
    "ftp://example.com",
    "file:///etc/passwd",
    "javascript:alert(1)",
    "db.internal",
  ])
    assert.throws(() => parseSite(bad), /public website|web address/, bad);
});

test("refuses a redirect to a private address", async (t) => {
  t.mock.method(
    globalThis,
    "fetch",
    async () =>
      new Response(null, {
        status: 302,
        headers: { location: "http://169.254.169.254/" },
      }),
  );
  await assert.rejects(fetchSite("example.com"), /public website/);
});

test("refuses bot checks and blocked pages", async (t) => {
  const mock = t.mock.method(
    globalThis,
    "fetch",
    async () =>
      new Response(
        `<html><body><script>${"x".repeat(200)}</script></body></html>`,
        {
          headers: { "content-type": "text/html" },
        },
      ),
  );
  await assert.rejects(fetchSite("example.com"), /blank until/);
  mock.mock.mockImplementation(async () => new Response("no", { status: 403 }));
  await assert.rejects(fetchSite("example.com"), /blocks automated/);
});
