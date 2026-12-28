interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  stock: number;
}

interface RawProduct extends Omit<Product, 'price'> {
  price: number | string;
}

const grid = document.querySelector<HTMLElement>('#products')!;
const cartCount = document.querySelector<HTMLElement>('#cart-count')!;
const cartTotal = document.querySelector<HTMLElement>('#cart-total')!;
const cart: Product[] = [];

function createCard(product: Product): HTMLElement {
  const card = document.createElement('article');
  card.className = 'card';

  const image = document.createElement('img');
  image.src = product.image;
  image.alt = product.name;

  const title = document.createElement('h2');
  title.textContent = product.name;

  const price = document.createElement('p');
  price.className = 'price';
  price.textContent = `$${product.price.toFixed(2)}`;

  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Add to cart';
  button.addEventListener('click', () => {
    cart.push(product);
    showCart();
  });

  card.append(image, title, price, button);
  return card;
}

function getTotal(products: Product[]): number {
  return products.reduce((total, product) => total + product.price, 0);
}

function showCart(): void {
  cartCount.textContent = String(cart.length);
  cartTotal.textContent = String(getTotal(cart));
}

function toProduct(raw: RawProduct): Product {
  const price = Number(raw.price);
  if (Number.isNaN(price)) {
    throw new Error(`Product ${raw.id} has a wrong price: ${raw.price}`);
  }
  return { ...raw, price };
}

async function loadJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  return response.json();
}

async function showProducts(): Promise<void> {
  const rawProducts = await loadJson<RawProduct[]>('products.json');
  const products = rawProducts.map(toProduct);
  grid.append(...products.map(createCard));
}

showProducts();
