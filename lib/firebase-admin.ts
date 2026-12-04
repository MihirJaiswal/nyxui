import "server-only";

import { createRemoteJWKSet, importPKCS8, jwtVerify, SignJWT } from "jose";

/**
 * Server-side Firebase. Used to verify Google sign-in tokens and to read and
 * write Pro entitlements, which must not be writable from the client.
 *
 * This deliberately avoids the `firebase-admin` SDK: it depends on Node-only
 * internals (gRPC, http2, native crypto bindings) and does not run on edge
 * runtimes such as Cloudflare Workers. Everything here is plain `fetch` plus
 * `jose`, so it runs the same on Node, Vercel, and Workers.
 *
 * Needs a service account from Firebase Console → Project settings →
 * Service accounts → Generate new private key:
 * FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY.
 */

function config() {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  // Hosts often store the key with literal \n sequences.
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!projectId || !clientEmail || !privateKey) {
    throw new Error(
      "Firebase admin is not configured — set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL and FIREBASE_PRIVATE_KEY.",
    );
  }
  return { projectId, clientEmail, privateKey };
}

// ---------------------------------------------------------------------------
// ID token verification
// ---------------------------------------------------------------------------

// Google's public keys for Firebase ID tokens. jose caches and rotates them.
const firebaseKeys = createRemoteJWKSet(
  new URL(
    "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com",
  ),
);

/**
 * Verify a Firebase ID token from the client and return the signed-in
 * user's verified email, or null if the token is missing or invalid.
 */
export async function verifyIdToken(
  token: string | null | undefined,
): Promise<{ uid: string; email: string } | null> {
  if (!token) return null;

  try {
    const { projectId } = config();
    const { payload } = await jwtVerify(token, firebaseKeys, {
      issuer: `https://securetoken.google.com/${projectId}`,
      audience: projectId,
      algorithms: ["RS256"],
    });

    const uid = typeof payload.sub === "string" ? payload.sub : "";
    const email = typeof payload.email === "string" ? payload.email : "";
    // Google sign-in always yields a verified address; refuse anything else,
    // since entitlements are keyed by email.
    // Require an explicit `true`: an absent claim must not pass, or an
    // unverified email/password account could claim a buyer's address.
    if (!uid || !email || payload.email_verified !== true) return null;
    return { uid, email: email.toLowerCase() };
  } catch {
    return null;
  }
}

/** Pull the bearer token out of an incoming request. */
export function bearerToken(req: Request): string | null {
  const header = req.headers.get("authorization");
  if (!header?.toLowerCase().startsWith("bearer ")) return null;
  return header.slice(7).trim() || null;
}

// ---------------------------------------------------------------------------
// Firestore over REST
// ---------------------------------------------------------------------------

let cachedToken: { value: string; expiresAt: number } | null = null;

/** OAuth access token for the service account, cached until near expiry. */
async function accessToken(): Promise<string> {
  if (cachedToken && cachedToken.expiresAt > Date.now() + 60_000) {
    return cachedToken.value;
  }

  const { clientEmail, privateKey } = config();
  const key = await importPKCS8(privateKey, "RS256");
  const assertion = await new SignJWT({
    scope: "https://www.googleapis.com/auth/datastore",
  })
    .setProtectedHeader({ alg: "RS256", typ: "JWT" })
    .setIssuer(clientEmail)
    .setSubject(clientEmail)
    .setAudience("https://oauth2.googleapis.com/token")
    .setIssuedAt()
    .setExpirationTime("1h")
    .sign(key);

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });
  if (!res.ok) {
    throw new Error(`Google token exchange failed: ${res.status}`);
  }
  const json = (await res.json()) as {
    access_token: string;
    expires_in: number;
  };
  cachedToken = {
    value: json.access_token,
    expiresAt: Date.now() + json.expires_in * 1000,
  };
  return cachedToken.value;
}

export type FirestoreScalar = string | number | boolean | null;
type FirestoreValue =
  | { stringValue: string }
  | { integerValue: string }
  | { doubleValue: number }
  | { booleanValue: boolean }
  | { nullValue: null }
  | { timestampValue: string };

function encode(value: FirestoreScalar): FirestoreValue {
  if (value === null) return { nullValue: null };
  if (typeof value === "boolean") return { booleanValue: value };
  if (typeof value === "number") {
    return Number.isInteger(value)
      ? { integerValue: String(value) }
      : { doubleValue: value };
  }
  return { stringValue: value };
}

function decode(value: Record<string, unknown>): FirestoreScalar {
  if ("stringValue" in value) return value.stringValue as string;
  if ("integerValue" in value) return Number(value.integerValue);
  if ("doubleValue" in value) return value.doubleValue as number;
  if ("booleanValue" in value) return value.booleanValue as boolean;
  if ("timestampValue" in value) {
    return new Date(value.timestampValue as string).getTime();
  }
  return null;
}

function documentUrl(collection: string, id: string) {
  const { projectId } = config();
  return `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/${collection}/${encodeURIComponent(id)}`;
}

/** Read one document's flat fields, or null if it doesn't exist. */
export async function firestoreGet(
  collection: string,
  id: string,
): Promise<Record<string, FirestoreScalar> | null> {
  const res = await fetch(documentUrl(collection, id), {
    headers: { authorization: `Bearer ${await accessToken()}` },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Firestore read failed: ${res.status}`);

  const doc = (await res.json()) as {
    fields?: Record<string, Record<string, unknown>>;
  };
  const out: Record<string, FirestoreScalar> = {};
  for (const [field, value] of Object.entries(doc.fields ?? {})) {
    out[field] = decode(value);
  }
  return out;
}

/**
 * Write flat fields to a document, creating it if needed. Only the given
 * fields are touched — the same as the SDK's `set(..., { merge: true })`.
 */
export async function firestoreMerge(
  collection: string,
  id: string,
  data: Record<string, FirestoreScalar>,
): Promise<void> {
  const url = new URL(documentUrl(collection, id));
  for (const field of Object.keys(data)) {
    url.searchParams.append("updateMask.fieldPaths", field);
  }
  const fields = Object.fromEntries(
    Object.entries(data).map(([field, value]) => [field, encode(value)]),
  );

  const res = await fetch(url, {
    method: "PATCH",
    headers: {
      authorization: `Bearer ${await accessToken()}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({ fields }),
  });
  if (!res.ok) throw new Error(`Firestore write failed: ${res.status}`);
}
