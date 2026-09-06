#!/usr/bin/env node
/**
 * `output: "standalone"` deliberately omits `.next/static` and `public` from the
 * standalone folder — the Dockerfile copies them in as separate layers so they
 * can be cached and served by a CDN.
 *
 * Running the standalone server locally therefore needs the same copy. Doing it
 * by hand drifts: a rebuild replaces the chunk hashes in the prerendered HTML
 * while the old assets stay behind, and every request for a chunk 400s with a
 * ChunkLoadError in the browser and nothing at all in the server log.
 *
 * Wiring it to postbuild means the two cannot disagree.
 */
import { cp, rm, access } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const standalone = join(root, '.next', 'standalone');

try {
  await access(standalone);
} catch {
  console.log('· no standalone output; nothing to prepare');
  process.exit(0);
}

for (const [from, to] of [
  [join(root, '.next', 'static'), join(standalone, '.next', 'static')],
  [join(root, 'public'), join(standalone, 'public')],
]) {
  try {
    await access(from);
  } catch {
    continue;
  }
  // Remove first: cp -r into an existing directory nests instead of replacing,
  // which is how stale assets survive a rebuild.
  await rm(to, { recursive: true, force: true });
  await cp(from, to, { recursive: true });
}

console.log('✓ standalone prepared (static + public copied)');
