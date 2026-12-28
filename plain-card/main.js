const grid = document.querySelector('#products');
const cartCount = document.querySelector('#cart-count');
let count = 0;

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
  button.addEventListener('click', () => {
    count = count + 1;
    cartCount.textContent = count;
  });

  card.append(image, title, price, button);
  return card;
}

async function showProducts() {
  const response = await fetch('products.json');
  const products = await response.json();
  grid.append(...products.map(createCard));
}

showProducts();
