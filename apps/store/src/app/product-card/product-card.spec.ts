import { TestBed } from '@angular/core/testing';
import { Product } from '@demostore/models';
import { provideRouter } from '@angular/router';
import { MUG } from '../testing/products';
import { ProductCard } from './product-card';

describe('ProductCard', () => {
  async function show(product: Product) {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(ProductCard);
    fixture.componentRef.setInput('product', product);
    await fixture.whenStable();
    return { card: fixture.componentInstance, page: fixture.nativeElement as HTMLElement };
  }

  it('shows the name and the price', async () => {
    const { page } = await show(MUG);

    expect(page.textContent).toContain('Ceramic Mug');
    expect(page.textContent).toContain('$10.00');
  });

  it('tells the parent which product was added', async () => {
    const { card, page } = await show(MUG);
    const added: Product[] = [];
    card.add.subscribe((product) => added.push(product));

    page.querySelector('button')?.click();

    expect(added).toEqual([MUG]);
  });

  it('says when a product is out of stock', async () => {
    const { page } = await show({ ...MUG, stock: 0 });

    expect(page.textContent).toContain('Out of stock');
  });
});
