// The local API of DemoStore. Start it with: npm run api
import { createServer } from 'node:http';
import { PRODUCTS } from '../src/app/products.ts';
import { createShopApi } from './shop-api.ts';

const port = Number(process.env['PORT'] ?? 4510);
const handle = createShopApi(PRODUCTS);

createServer((request, response) => {
  const url = new URL(request.url ?? '/', 'http://localhost');
  const answer = handle({
    method: request.method ?? 'GET',
    path: url.pathname,
    query: url.searchParams,
  });
  setTimeout(() => {
    response.writeHead(answer.status, { 'content-type': 'application/json' });
    response.end(JSON.stringify(answer.body));
  }, answer.delay);
}).listen(port, () => console.log(`The API is running on port ${port}`));
