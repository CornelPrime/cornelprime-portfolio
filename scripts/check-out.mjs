#!/usr/bin/env node
/**
 * Three promises, checked against the built files: no page loads anything from
 * another origin, no page ships more than 120 kB of compressed script, and
 * every internal link reaches a page, and a section, that exists.
 */
import { readFile, readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'out');
const LIMIT = 120;
const files = (await readdir(out, { recursive: true })).filter((f) => /\.(html|css)$/.test(f));
const problems = [];

const served = new Set((await readdir(out, { recursive: true })).map((f) => `/${f}`));
const ids = new Map();
for (const f of files.filter((f) => f.endsWith('.html'))) {
  const text = await readFile(join(out, f), 'utf8');
  ids.set(`/${f}`, new Set([...text.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}

for (const file of files) {
  const text = await readFile(join(out, file), 'utf8');
  const loads = file.endsWith('.css')
    ? [...text.matchAll(/(?:url\(\s*["']?|@import\s+["'])((?:https?:)?\/\/[^"')]+)/g)].map((m) => m[1])
    : [
        ...[...text.matchAll(/<(?:script|img|iframe|source|video|audio)\b[^>]*?\bsrc="((?:https?:)?\/\/[^"]+)"/g)].map((m) => m[1]),
        ...[...text.matchAll(/<link\b[^>]*>/g)]
          .filter(([tag]) => !/rel="canonical"/.test(tag))
          .flatMap(([tag]) => tag.match(/href="((?:https?:)?\/\/[^"]+)"/)?.[1] ?? []),
      ];
  for (const url of loads) problems.push(`${file} loads ${url}`);

  if (file.endsWith('.html')) {
    for (const [, href] of text.matchAll(/<a\b[^>]*?\shref="([/#][^"]*)"/g)) {
      const [path, hash] = href.split('#');
      const target = [path === '' ? `/${file}` : path === '/' ? '/index.html' : `${path}.html`, path].find((p) => served.has(p));
      if (!target) problems.push(`${file} links to ${href}, which does not exist`);
      else if (hash && !ids.get(target)?.has(hash)) problems.push(`${file} links to ${href}, but nothing there has that id`);
    }

    // nomodule scripts are for browsers that never run the rest.
    const scripts = [...text.matchAll(/<script\b[^>]*>/g)]
      .filter(([tag]) => !/nomodule/i.test(tag))
      .flatMap(([tag]) => tag.match(/src="(\/[^"]+)"/)?.[1] ?? []);
    let bytes = 0;
    for (const src of new Set(scripts)) bytes += gzipSync(await readFile(join(out, decodeURIComponent(src)))).length;
    const kb = Math.round(bytes / 1024);
    console.log(`${String(kb).padStart(4)} kB  ${file}`);
    if (kb > LIMIT) problems.push(`${file} ships ${kb} kB of script, over ${LIMIT} kB`);
  }
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('Nothing is loaded from another origin, and every internal link works.');
