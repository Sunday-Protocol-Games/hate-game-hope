// Copyright 2027 Sunday Protocol Games
// SPDX-License-Identifier: Apache-2.0

// Serves the game on this computer only: node tools/serve.js [port]
//
// Opening index.html as a file won't do, because browsers refuse to load modules from file:// URLs.

import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const port = Number(process.argv[2] ?? 4500);

const CONTENT_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.mp3': 'audio/mpeg',
  '.woff2': 'font/woff2',
};

/** Only what the game is made of. The rest of the folder is nobody's business. */
const SERVED = /^\/(index\.html|style\.css|(src|content)\/.+)$/;

// As strict as the live site's policy, so that anything it would block breaks here first.
const SECURITY_POLICY = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "font-src 'self'",
  "img-src 'self'",
  "media-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ');

async function respond(request, response) {
  try {
    const { pathname } = new URL(request.url, 'http://localhost');
    const path = normalize(decodeURIComponent(pathname)).replace(/\/$/, '/index.html');
    if (!SERVED.test(path)) throw new Error('not served');

    const body = await readFile(join(root, path));
    // Music is asked for in pieces, by whoever wants to begin in the middle.
    const range = request.headers.range?.match(/^bytes=(\d+)-(\d*)$/);
    const from = Number(range?.[1] ?? 0);
    const to = Math.min(Number(range?.[2] || body.length - 1), body.length - 1);
    response.writeHead(range ? 206 : 200, {
      'accept-ranges': 'bytes',
      ...(range && { 'content-range': `bytes ${from}-${to}/${body.length}` }),
      'content-type': CONTENT_TYPES[extname(path)] ?? 'application/octet-stream',
      'cache-control': 'no-store',
      'content-security-policy': SECURITY_POLICY,
    });
    response.end(range ? body.subarray(from, to + 1) : body);
  } catch {
    response.writeHead(404).end('Not here.');
  }
}

createServer(respond).listen(port, '127.0.0.1', () => {
  console.log(`http://localhost:${port}/`);
});
