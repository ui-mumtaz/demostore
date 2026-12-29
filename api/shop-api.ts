import type { Order, OrderRequest } from '@demostore/models';
import type { Product, Review, ReviewRequest } from '@demostore/models';

export interface ApiRequest {
  method: string;
  path: string;
  query: URLSearchParams;
  body?: unknown;
  orderKey?: string;
}

export interface ApiResponse {
  status: number;
  body: unknown;
  delay: number;
}

// All rules of our fake shop server. It knows nothing about the network.
export function createShopApi(products: Product[], onStockChange?: (product: Product) => void) {
  const orders: Order[] = [];
  const usedKeys = new Map<string, Order>();
  const reviews: Review[] = [];
  const usedReviewKeys = new Map<string, Review>();

  function addReview(
    productId: number,
    review: Partial<ReviewRequest> | undefined,
    key?: string,
  ): ApiResponse {
    const existing = key && usedReviewKeys.get(key);
    if (existing) {
      return { status: 200, body: existing, delay: 200 };
    }
    const name = typeof review?.name === 'string' ? review.name.trim() : '';
    const text = typeof review?.text === 'string' ? review.text.trim() : '';
    const stars = Number(review?.stars);
    if (!name || !text || !Number.isInteger(stars) || stars < 1 || stars > 5) {
      const message = 'A review needs a name, a text and 1 to 5 stars';
      return { status: 400, body: { message }, delay: 0 };
    }
    const created: Review = { id: reviews.length + 1, productId, name, stars, text };
    reviews.push(created);
    if (key) {
      usedReviewKeys.set(key, created);
    }
    return { status: 201, body: created, delay: 500 };
  }

  function placeOrder(order: OrderRequest, key: string): ApiResponse {
    const existing = usedKeys.get(key);
    if (existing) {
      return { status: 200, body: existing, delay: 200 };
    }
    const created: Order = { ...order, id: orders.length + 1, status: 'new' };
    orders.push(created);
    usedKeys.set(key, created);
    return { status: 201, body: created, delay: 800 };
  }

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
    if (request.path === '/api/orders' && request.method === 'GET') {
      return { status: 200, body: orders, delay: 200 };
    }
    if (request.path === '/api/orders' && request.method === 'POST') {
      if (!request.orderKey) {
        return { status: 400, body: { message: 'The order key is missing' }, delay: 0 };
      }
      return placeOrder(request.body as OrderRequest, request.orderKey);
    }
    const orderId = request.path.match(/^\/api\/orders\/(\d+)$/)?.[1];
    const order = orders.find((item) => item.id === Number(orderId));
    if (request.method === 'PATCH' && order) {
      order.status = (request.body as Pick<Order, 'status'>).status;
      return { status: 200, body: order, delay: 200 };
    }
    const reviewsOf = request.path.match(/^\/api\/products\/(\d+)\/reviews$/)?.[1];
    if (reviewsOf && products.some((item) => item.id === Number(reviewsOf))) {
      const productId = Number(reviewsOf);
      if (request.method === 'GET') {
        const found = reviews.filter((review) => review.productId === productId);
        return { status: 200, body: found, delay: 200 };
      }
      if (request.method === 'POST') {
        return addReview(
          productId,
          request.body as Partial<ReviewRequest> | undefined,
          request.orderKey,
        );
      }
    }
    const id = request.path.match(/^\/api\/products\/(\d+)$/)?.[1];
    const product = products.find((item) => item.id === Number(id));
    if (request.method === 'PATCH' && product) {
      product.stock = (request.body as Pick<Product, 'stock'>).stock;
      onStockChange?.(product);
    }
    if (product) {
      return { status: 200, body: product, delay: 200 };
    }
    return { status: 404, body: { message: 'Not found' }, delay: 0 };
  };
}
