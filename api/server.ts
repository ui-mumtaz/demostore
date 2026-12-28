// The local API of DemoStore. Start it with: npm run api
import { createServer } from 'node:http';
import { PRODUCTS } from './products.ts';
import { createShopApi } from './shop-api.ts';

const port = Number(process.env['PORT'] ?? 4510);
const mode = process.argv[2] ?? 'normal'; // normal, slow or broken
const handle = createShopApi(PRODUCTS);

createServer(async (request, response) => {
  const url = new URL(request.url ?? '/', 'http://localhost');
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
