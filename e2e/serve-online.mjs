// Serves the online build like CloudFront: page addresses get index.html, missing files get an error.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const types = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml' };

createServer(async (request, response) => {
  const { pathname } = new URL(request.url, 'http://localhost');
  const file = pathname.split('/').pop().includes('.') ? pathname : '/index.html';
  try {
    const content = await readFile('dist/apps/store/browser' + file);
    response.writeHead(200, { 'content-type': types[file.split('.').pop()] ?? 'image/webp' });
    response.end(content);
  } catch {
    response.writeHead(403).end('AccessDenied');
  }
}).listen(4220);
