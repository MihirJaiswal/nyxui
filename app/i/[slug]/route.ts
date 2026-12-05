import { getSkill, skillRawUrl } from "@/lib/skills";
import { verifyInstallToken } from "@/lib/skill-access";

// Pro-gated: the script embeds a per-request token check.
export const dynamic = "force-dynamic";

const SHELL_HEADERS = {
  "Content-Type": "text/x-shellscript; charset=utf-8",
  "Cache-Control": "no-store",
};

/**
 * A script that only prints a message and fails, so `| sh` stops cleanly.
 * Served with 200 on purpose: the documented command uses `curl -f`, which
 * would swallow the body of an error status and show a bare "(22) 401".
 * The failure is carried by the script's `exit 1` instead.
 */
function failScript(lines: string[]): Response {
  const body = lines
    .map((line) => `echo '${line.replace(/'/g, "'\\''")}' >&2`)
    .join("\n");
  return new Response(`#!/bin/sh\n${body}\nexit 1\n`, {
    headers: SHELL_HEADERS,
  });
}

/**
 * One-line skill installer for Pro customers:
 * `curl -fsSL "nyxui.com/i/<slug>?t=<token>" | sh`.
 * The skill page builds the command with a short-lived token for signed-in,
 * entitled users. Installs into ./.claude/skills/<slug>/ by default, or
 * ~/.claude/skills/<slug>/ with `sh -s -- -g`.
 */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
): Promise<Response> {
  const { slug } = await params;
  const skill = getSkill(slug);

  if (!skill) {
    return failScript([
      `No Nyx UI skill named '${slug.replace(/[^a-z0-9-]/g, "")}'.`,
    ]);
  }

  const pageUrl = new URL(`/skills/${skill.slug}`, request.url).toString();
  const token = new URL(request.url).searchParams.get("t");

  if (!skill.free && !(await verifyInstallToken(skill.slug, token))) {
    return failScript([
      token
        ? `This install link has expired. Copy a fresh command from ${pageUrl}`
        : `${skill.title} is part of Nyx UI Pro.`,
      `Sign in with your Pro email at ${pageUrl} to get your install command.`,
    ]);
  }

  const rawUrl = skill.free
    ? skillRawUrl(skill.slug)
    : `${skillRawUrl(skill.slug)}?t=${encodeURIComponent(token ?? "")}`;
  const script = `#!/bin/sh
# Nyx UI skill installer: ${skill.title.replace(/[\r\n]+/g, " ")}
set -e

SLUG="${skill.slug}"
URL="${rawUrl}"
DIR=".claude/skills/$SLUG"

case "$1" in
  -g|--global|--personal) DIR="$HOME/.claude/skills/$SLUG" ;;
esac

mkdir -p "$DIR"
curl -fsSL "$URL" -o "$DIR/SKILL.md"
printf '\\033[32m✓\\033[0m Installed %s → %s/SKILL.md\\n' "$SLUG" "$DIR"
`;

  return new Response(script, { headers: SHELL_HEADERS });
}
