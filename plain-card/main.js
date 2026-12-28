const grid = document.querySelector('#products');
const cartCount = document.querySelector('#cart-count');
const cartTotal = document.querySelector('#cart-total');
const cart = [];

function createCard(product) {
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
  button.dataset.price = product.price;
  button.addEventListener('click', () => {
    cart.push(button.dataset.price);
    showCart();
  });

  card.append(image, title, price, button);
  return card;
}

function getTotal(prices) {
  return prices.reduce((total, price) => total + price);
}

function showCart() {
  cartCount.textContent = cart.length;
  cartTotal.textContent = getTotal(cart);
}

async function showProducts() {
  const response = await fetch('products.json');
  const products = await response.json();
  grid.append(...products.map(createCard));
}

showProducts();
