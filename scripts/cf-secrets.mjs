#!/usr/bin/env node
/**
 * cf-secrets — print the Worker's runtime secrets from .env.local as JSON,
 * for piping straight into Wrangler without ever showing a value:
 *
 *   node scripts/cf-secrets.mjs | npx wrangler secret bulk
 *
 * Only the names in KEYS are read. Values never touch disk or the terminal.
 */

import { readFileSync } from "node:fs";

const KEYS = [
  "FIREBASE_CLIENT_EMAIL",
  "FIREBASE_PRIVATE_KEY",
  "FIREBASE_PROJECT_ID",
  "POLAR_ACCESS_TOKEN",
  "POLAR_ANNUAL_PRODUCT_ID",
  "POLAR_LIFETIME_PRODUCT_ID",
  "POLAR_SERVER",
  "POLAR_WEBHOOK_SECRET",
  "POSTHOG_PERSONAL_API_KEY",
  "POSTHOG_PROJECT_ID",
];

const env = {};
for (const line of readFileSync(".env.local", "utf8").split(/\r?\n/)) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) continue;
  const i = trimmed.indexOf("=");
  const key = trimmed.slice(0, i).replace(/^export\s+/, "").trim();
  let value = trimmed.slice(i + 1).trim();
  const quoted =
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"));
  if (quoted) value = value.slice(1, -1);
  env[key] = value;
}

const present = KEYS.filter((key) => env[key]);
const missing = KEYS.filter((key) => !env[key]);
if (missing.length) {
  // Goes to stderr so it shows in the terminal but not in the piped JSON.
  console.error(
    `Not in .env.local, set these separately with "npx wrangler secret put <NAME>": ${missing.join(", ")}`,
  );
}

process.stdout.write(
  JSON.stringify(Object.fromEntries(present.map((key) => [key, env[key]]))),
);
