import type { Product } from '../src/app/product';

export interface ApiRequest {
  method: string;
  path: string;
  query: URLSearchParams;
}

export interface ApiResponse {
  status: number;
  body: unknown;
  delay: number;
}

// All rules of our fake shop server. It knows nothing about the network.
export function createShopApi(products: Product[]) {
  function searchProducts(text: string): ApiResponse {
    const found = products.filter((product) => product.name.toLowerCase().includes(text));
    // Short searches are slow on purpose, so we can see what happens.
    const delay = text.length > 0 && text.length <= 2 ? 1500 : 200;
    return { status: 200, body: found, delay };
  }

  return function handle(request: ApiRequest): ApiResponse {
    if (request.method === 'GET' && request.path === '/api/products') {
      return searchProducts((request.query.get('q') ?? '').toLowerCase());
    }
    const id = request.path.match(/^\/api\/products\/(\d+)$/)?.[1];
    const product = products.find((item) => item.id === Number(id));
    if (request.method === 'GET' && product) {
      return { status: 200, body: product, delay: 200 };
    }
    return { status: 404, body: { message: 'Not found' }, delay: 0 };
  };
}
