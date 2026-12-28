interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  stock: number;
}

const grid = document.querySelector<HTMLElement>('#products')!;
const cartCount = document.querySelector<HTMLElement>('#cart-count')!;
const cartTotal = document.querySelector<HTMLElement>('#cart-total')!;
const cart: number[] = [];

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
  button.dataset.price = String(product.price);
  button.addEventListener('click', () => {
    cart.push(button.dataset.price);
    showCart();
  });

  card.append(image, title, price, button);
  return card;
}

function getTotal(prices: number[]): number {
  return prices.reduce((total, price) => total + price);
}

function showCart(): void {
  cartCount.textContent = String(cart.length);
  cartTotal.textContent = String(getTotal(cart));
}

async function showProducts(): Promise<void> {
  const response = await fetch('products.json');
  const products: Product[] = await response.json();
  grid.append(...products.map(createCard));
}

showProducts();
