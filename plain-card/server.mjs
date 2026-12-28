// A tiny web server for this folder. It needs no packages.
// Start it with: node plain-card/server.mjs
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';

const port = Number(process.env.PORT ?? 4500);
const types = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
};

createServer(async (request, response) => {
  const path = new URL(request.url, 'http://localhost').pathname;
  const file = join(import.meta.dirname, normalize(path === '/' ? '/index.html' : path));
  try {
    const content = await readFile(file);
    response.setHeader('content-type', types[extname(file)] ?? 'text/plain');
    response.end(content);
  } catch {
    response.statusCode = 404;
    response.end('Not found');
  }
}).listen(port, () => console.log(`DemoStore is running: http://localhost:${port}`));
