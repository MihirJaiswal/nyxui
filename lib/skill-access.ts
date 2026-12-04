import "server-only";

import { bearerToken, verifyIdToken } from "@/lib/firebase-admin";
import { getEntitlement, isActive } from "@/lib/entitlement";

/**
 * Pro gating for agent skills.
 *
 * Skills are read in the browser through `/api/pro/skills/<slug>` (Firebase
 * ID token + active plan), the same check as Pro component source. The
 * one-line installer can't carry a sign-in, so entitled users get a
 * short-lived install token instead: an HMAC over the slug and an expiry,
 * scoped to one skill. Sharing a copied command leaks one skill for a few
 * minutes, not a reusable key.
 */

/** How long a copied install command keeps working. */
export const INSTALL_TOKEN_TTL_S = 10 * 60;

const encoder = new TextEncoder();
let keyPromise: Promise<CryptoKey> | null = null;

/**
 * The signing key. Uses `SKILL_INSTALL_SECRET` when set, so install links can
 * be rotated on their own; otherwise derives one from the Firebase key, so no
 * extra deployment variable is required.
 */
function signingKey(): Promise<CryptoKey> {
  if (!keyPromise) {
    const secret =
      process.env.SKILL_INSTALL_SECRET || process.env.FIREBASE_PRIVATE_KEY;
    if (!secret) {
      return Promise.reject(new Error("No install-token secret is set"));
    }
    keyPromise = (async () => {
      const material = await crypto.subtle.digest(
        "SHA-256",
        encoder.encode(`nyxui-skill-install:${secret}`),
      );
      return crypto.subtle.importKey(
        "raw",
        material,
        { name: "HMAC", hash: "SHA-256" },
        false,
        ["sign"],
      );
    })();
    // Don't cache a failure forever: the next request tries again.
    keyPromise.catch(() => {
      keyPromise = null;
    });
  }
  return keyPromise;
}

function toBase64Url(bytes: ArrayBuffer): string {
  let binary = "";
  for (const byte of new Uint8Array(bytes)) binary += String.fromCharCode(byte);
  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

async function signature(slug: string, exp: number): Promise<string> {
  const sig = await crypto.subtle.sign(
    "HMAC",
    await signingKey(),
    encoder.encode(`${slug}.${exp}`),
  );
  return toBase64Url(sig);
}

/** `<exp>.<sig>`, valid for one skill until `exp` (unix seconds). */
export async function createInstallToken(
  slug: string,
): Promise<{ token: string; expiresAt: number }> {
  const exp = Math.floor(Date.now() / 1000) + INSTALL_TOKEN_TTL_S;
  return { token: `${exp}.${await signature(slug, exp)}`, expiresAt: exp };
}

export async function verifyInstallToken(
  slug: string,
  token: string | null,
): Promise<boolean> {
  if (!token) return false;
  const match = /^(\d{10})\.([A-Za-z0-9_-]{43})$/.exec(token);
  if (!match) return false;
  const exp = Number(match[1]);
  const now = Date.now() / 1000;
  // Expired, or further out than any token we'd ever issue.
  if (exp < now || exp > now + INSTALL_TOKEN_TTL_S + 60) return false;
  let expected: string;
  try {
    expected = await signature(slug, exp);
  } catch {
    return false; // No key available: fail closed, never 500.
  }
  // Constant-time compare.
  let diff = expected.length ^ match[2].length;
  for (let i = 0; i < expected.length; i++) {
    diff |= expected.charCodeAt(i) ^ (match[2].charCodeAt(i) || 0);
  }
  return diff === 0;
}

export type SkillAccess =
  | { ok: true; email: string }
  | {
      ok: false;
      status: 401 | 403 | 503;
      /** Machine-readable, so the UI never has to parse the message. */
      reason: "signin" | "no_plan" | "unavailable";
      message: string;
    };

/** Checks the request's Firebase ID token against an active Pro plan. */
export async function checkSkillAccess(req: Request): Promise<SkillAccess> {
  try {
    const identity = await verifyIdToken(bearerToken(req));
    if (!identity) {
      return {
        ok: false,
        status: 401,
        reason: "signin",
        message: "Sign in to read Pro skills.",
      };
    }
    if (!isActive(await getEntitlement(identity.email))) {
      return {
        ok: false,
        status: 403,
        reason: "no_plan",
        message: `${identity.email} doesn't have an active Nyx UI Pro plan.`,
      };
    }
    return { ok: true, email: identity.email };
  } catch {
    // Entitlement store unreachable: fail closed, but say it's temporary.
    return {
      ok: false,
      status: 503,
      reason: "unavailable",
      message: "Couldn't check your plan right now. Try again in a moment.",
    };
  }
}
