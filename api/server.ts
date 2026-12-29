// The local API of DemoStore. Start it with: npm run api
import { createServer, type ServerResponse } from 'node:http';
import { PRODUCTS } from './products.ts';
import { createShopApi } from './shop-api.ts';

const port = Number(process.env['PORT'] ?? 4510);
const mode = process.argv[2] ?? 'normal'; // normal, slow or broken
const listeners = new Set<ServerResponse>();
const handle = createShopApi(PRODUCTS, ({ id, stock }) => {
  listeners.forEach((listener) => listener.write(`data: ${JSON.stringify({ [id]: stock })}\n\n`));
});

// The connection stays open. First all numbers, then every change.
function listen(response: ServerResponse): void {
  const all = Object.fromEntries(PRODUCTS.map(({ id, stock }) => [id, stock]));
  response.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-cache' });
  response.write(`data: ${JSON.stringify(all)}\n\n`);
  listeners.add(response);
  response.on('close', () => listeners.delete(response));
}

createServer(async (request, response) => {
  const url = new URL(request.url ?? '/', 'http://localhost');
  if (url.pathname === '/api/stock-changes' && mode !== 'broken') {
    return listen(response);
  }
  const text = (await request.toArray()).join('');
  const answer =
    mode === 'broken'
      ? { status: 500, body: { message: 'The server has a problem' }, delay: 200 }
      : handle({
          method: request.method ?? 'GET',
          path: url.pathname,
          query: url.searchParams,
          body: text ? JSON.parse(text) : undefined,
          orderKey: request.headers['idempotency-key'] as string | undefined,
        });
  const delay = mode === 'slow' ? 4000 : answer.delay;
  setTimeout(() => {
    response.writeHead(answer.status, { 'content-type': 'application/json' });
    response.end(JSON.stringify(answer.body));
  }, delay);
}).listen(port, () => console.log(`The API is running on port ${port}, mode: ${mode}`));
