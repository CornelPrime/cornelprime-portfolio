#!/usr/bin/env node
/**
 * Prints the built /cv page to the PDF that the Download buttons serve. Run it
 * after `pnpm build` whenever src/content/person.ts changes. Needs Chrome;
 * set CHROME if it isn't in the usual macOS location.
 */
import { execFile, spawn } from 'node:child_process';
import { cp, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const name = 'Ifoghale-Cornelius-CV.pdf';
const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const port = '47197';
const temp = await mkdtemp(join(tmpdir(), 'cv-'));
const server = spawn(process.execPath, [join(root, 'scripts', 'serve.mjs')], { env: { ...process.env, PORT: port } });

try {
  await new Promise((ready, fail) => {
    server.stdout.once('data', ready);
    server.once('exit', () => fail(new Error('The preview server did not start.')));
  });
  await promisify(execFile)(
    chrome,
    ['--headless', '--no-pdf-header-footer', `--user-data-dir=${join(temp, 'profile')}`, `--print-to-pdf=${join(temp, name)}`, `http://localhost:${port}/cv`],
    { timeout: 45_000 },
  );
  await cp(join(temp, name), join(root, 'public', name));
  await cp(join(temp, name), join(root, 'out', name));
  console.log(`Wrote public/${name}`);
} finally {
  server.kill();
  await rm(temp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
