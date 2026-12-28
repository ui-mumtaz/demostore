import type { Product } from '../apps/store/src/app/product';

export const PRODUCTS: Product[] = [
  { id: 1, name: 'Canvas Backpack', price: 49, image: 'images/backpack.svg', stock: 8 },
  { id: 2, name: 'Ceramic Mug', price: 10, image: 'images/mug.svg', stock: 25 },
  { id: 3, name: 'Desk Lamp', price: 35.5, image: 'images/lamp.svg', stock: 0 },
  { id: 4, name: 'Notebook Set', price: 20, image: 'images/notebooks.svg', stock: 14 },
  { id: 5, name: 'Water Bottle', price: 18, image: 'images/bottle.svg', stock: 30 },
  { id: 6, name: 'Wool Cap', price: 15, image: 'images/cap.svg', stock: 3 },
];
