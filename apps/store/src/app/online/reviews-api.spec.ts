import { createShopApi } from '@demostore/demo-api';
import { MUG } from '../testing/products';

describe('the reviews of the fake API', () => {
  const review = { name: ' Sara ', stars: 5, text: 'Great mug.' };

  function call(
    handle: ReturnType<typeof createShopApi>,
    method: string,
    path: string,
    body?: unknown,
  ) {
    return handle({ method, path, body, query: new URLSearchParams() });
  }

  it('stores a review for one product', () => {
    const handle = createShopApi([MUG, { ...MUG, id: 3 }]);

    expect(call(handle, 'POST', '/api/products/2/reviews', review).status).toBe(201);

    expect(call(handle, 'GET', '/api/products/2/reviews').body).toEqual([
      { id: 1, productId: 2, name: 'Sara', stars: 5, text: 'Great mug.' },
    ]);
    expect(call(handle, 'GET', '/api/products/3/reviews').body).toEqual([]);
  });

  it.each([{ name: ' ' }, { text: '' }, { stars: 0 }, { stars: 6 }, { stars: 2.5 }])(
    'refuses a review with %o',
    (wrong) => {
      const handle = createShopApi([MUG]);

      const answer = call(handle, 'POST', '/api/products/2/reviews', { ...review, ...wrong });

      expect(answer.status).toBe(400);
      expect(call(handle, 'GET', '/api/products/2/reviews').body).toEqual([]);
    },
  );

  it('stores a review only once when the same one is sent again', () => {
    const handle = createShopApi([MUG]);
    const path = '/api/products/2/reviews';
    const query = new URLSearchParams();

    handle({ method: 'POST', path, body: review, query, orderKey: 'a' });
    handle({ method: 'POST', path, body: review, query, orderKey: 'a' });

    expect(handle({ method: 'GET', path, query }).body).toHaveLength(1);
  });

  it('knows no reviews of a product that does not exist', () => {
    const handle = createShopApi([MUG]);

    expect(call(handle, 'POST', '/api/products/9/reviews', review).status).toBe(404);
  });
});
