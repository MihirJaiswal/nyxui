import { checkSkillAccess, verifyInstallToken } from "@/lib/skill-access";
import { getSkill } from "@/lib/skills";

// Pro-gated: every request is checked, nothing is prerendered or cached.
export const dynamic = "force-dynamic";

/**
 * Serves the installable SKILL.md to Pro customers. Accepts either a
 * short-lived install token (`?t=`, issued by /api/pro/skills/<slug> and
 * used by the one-line installer) or a Firebase ID token with an active plan.
 */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
): Promise<Response> {
  const { slug } = await params;
  const skill = getSkill(slug);

  if (!skill) {
    return new Response("Skill not found\n", { status: 404 });
  }

  const token = new URL(request.url).searchParams.get("t");
  const allowed =
    (await verifyInstallToken(skill.slug, token)) ||
    (await checkSkillAccess(request)).ok;

  if (!allowed) {
    return new Response(
      `${skill.title} is part of Nyx UI Pro.\nGet it at ${new URL(`/skills/${skill.slug}`, request.url).toString()}\n`,
      {
        status: 403,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-store",
        },
      },
    );
  }

  return new Response(skill.raw, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": `inline; filename="SKILL.md"`,
      "Cache-Control": "private, no-store",
    },
  });
}
