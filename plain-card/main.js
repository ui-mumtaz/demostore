const cartCount = document.querySelector('#cart-count');
const button = document.querySelector('.card button');
let count = 0;

button.addEventListener('click', () => {
  count = count + 1;
  cartCount.textContent = count;
});
