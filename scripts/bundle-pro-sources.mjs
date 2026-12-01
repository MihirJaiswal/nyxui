#!/usr/bin/env node
/**
 * bundle-pro-sources — snapshot the source files the Pro source API serves.
 *
 * /api/pro/source/[name] used to read registry files from disk on every
 * request. Edge runtimes such as Cloudflare Workers have no filesystem, so
 * the route now imports this snapshot instead. It holds every file a Pro
 * item, its `-demo`, or one of its registryDependencies can serve.
 *
 * Output lives under app/api/pro/, which sync-public excludes, so Pro
 * source never reaches the public mirror. Runs as part of
 * `pnpm registry:build`.
 */

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ROOT = process.cwd();
const OUT = join(ROOT, "app/api/pro/source/[name]/sources.generated.json");

// The public mirror has no Pro route to feed, so there is nothing to do.
if (!existsSync(dirname(OUT))) {
  console.log("bundle-pro-sources: no Pro source route here, skipping");
  process.exit(0);
}

const registry = JSON.parse(readFileSync(join(ROOT, "registry.json"), "utf8"));
const byName = new Map(registry.items.map((item) => [item.name, item]));
const normalise = (dep) =>
  dep
    .replace(/^https?:\/\/[^/]+\/r\//, "")
    .replace(/\.json$/, "")
    .replace(/^@nyxui-pro\//, "");

const paths = new Set();
for (const item of registry.items) {
  if (item.meta?.pro !== true) continue;
  const related = [item];
  const demo = byName.get(`${item.name}-demo`);
  if (demo?.meta?.pro === true) related.push(demo);
  for (const dep of item.registryDependencies ?? []) {
    const found = byName.get(normalise(dep));
    if (found) related.push(found);
  }
  for (const entry of related) {
    for (const file of entry.files ?? []) paths.add(file.path);
  }
}

const sources = {};
for (const path of [...paths].sort()) {
  sources[path] = readFileSync(join(ROOT, path), "utf8");
}

writeFileSync(OUT, JSON.stringify(sources));
const kb = (Buffer.byteLength(JSON.stringify(sources)) / 1024).toFixed(0);
console.log(`bundle-pro-sources: ${paths.size} files, ${kb} KB`);
