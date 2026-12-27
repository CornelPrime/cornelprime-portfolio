#!/usr/bin/env node
/**
 * Serves out/ the way nginx.conf does, for checking a build locally. The
 * security headers are read from nginx.conf so the two can't disagree.
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'out');
const port = Number(process.env.PORT ?? 3000);
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml',
  '.json': 'application/json', '.pdf': 'application/pdf', '.ico': 'image/x-icon',
};

const conf = await readFile(join(root, 'nginx.conf'), 'utf8');
const headers = Object.fromEntries(
  [...conf.matchAll(/^ {2}add_header (\S+) "([^"]+)" always;/gm)].map((m) => [m[1], m[2]]),
);

createServer(async (req, res) => {
  let path;
  try {
    path = normalize(decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname));
  } catch {
    res.writeHead(400).end();
    return;
  }
  const slashed = path.match(/^((?:\/[\w-]+)+)\/$/);
  if (slashed) {
    res.writeHead(301, { ...headers, Location: slashed[1] }).end();
    return;
  }
  const file = join(out, path);
  if (file !== out && !file.startsWith(out + sep)) {
    res.writeHead(403).end();
    return;
  }
  const tries = path === '/' ? [join(out, 'index.html')] : [file, `${file}.html`];
  for (const candidate of tries) {
    try {
      const body = await readFile(candidate);
      res.writeHead(200, { ...headers, 'Content-Type': types[extname(candidate)] ?? 'application/octet-stream' }).end(body);
      return;
    } catch {
      // Not this one; try the next.
    }
  }
  res.writeHead(404, { ...headers, 'Content-Type': types['.html'] }).end(await readFile(join(out, '404.html')));
}).listen(port, '127.0.0.1', () => console.log(`out/ is at http://localhost:${port}`));
