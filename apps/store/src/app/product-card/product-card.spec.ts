import { TestBed } from '@angular/core/testing';
import { Product } from '@demostore/models';
import { provideRouter } from '@angular/router';
import { FakeEventSource } from '../testing/fake-event-source';
import { MUG } from '../testing/products';
import { ProductCard } from './product-card';

describe('ProductCard', () => {
  beforeEach(() => vi.stubGlobal('EventSource', FakeEventSource));
  afterEach(() => vi.unstubAllGlobals());

  async function show(product: Product) {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(ProductCard);
    fixture.componentRef.setInput('product', product);
    TestBed.tick();
    FakeEventSource.last.send({ [product.id]: product.stock });
    await fixture.whenStable();
    return { fixture, card: fixture.componentInstance, page: fixture.nativeElement as HTMLElement };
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

  it('shows the new number when the stock changes', async () => {
    const { fixture, page } = await show(MUG);

    FakeEventSource.last.send({ [MUG.id]: 3 });
    await fixture.whenStable();

    expect(page.textContent).toContain('Only 3 left');
  });

  it('cannot be added when it is sold out', async () => {
    const { page } = await show({ ...MUG, stock: 0 });

    expect(page.querySelector('button')?.disabled).toBe(true);
  });

  it('uses the number from the product list until the first news arrives', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(ProductCard);
    fixture.componentRef.setInput('product', MUG);
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain('25 in stock');
  });
});
