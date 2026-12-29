import { TestBed } from '@angular/core/testing';
import { Cart } from './cart';
import { BACKPACK, MUG } from './testing/products';

describe('Cart', () => {
  let cart: Cart;

  beforeEach(() => {
    localStorage.clear();
    cart = TestBed.inject(Cart);
  });

  it('adds up the prices', () => {
    cart.add(MUG, 2);
    cart.add(BACKPACK);

    expect(cart.count()).toBe(3);
    expect(cart.total()).toBe(69);
  });

  it('takes ten percent off with SAVE10', () => {
    cart.add(MUG, 5);

    cart.discountCode.set('SAVE10');

    expect(cart.total()).toBe(45);
  });

  it('accepts the code in small letters', () => {
    cart.add(MUG, 5);

    cart.discountCode.set(' save10 ');

    expect(cart.total()).toBe(45);
  });

  it('ignores an unknown code', () => {
    cart.add(MUG, 5);

    cart.discountCode.set('FREE');

    expect(cart.total()).toBe(50);
  });

  it('starts empty and costs nothing', () => {
    expect(cart.count()).toBe(0);
    expect(cart.total()).toBe(0);
  });

  it('removes a line when the quantity is zero', () => {
    cart.add(MUG);

    cart.setQuantity(MUG.id, 0);

    expect(cart.lines()).toEqual([]);
  });
});
