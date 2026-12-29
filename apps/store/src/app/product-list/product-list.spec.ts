import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, DeferBlockBehavior, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MUG } from '../testing/products';
import { ProductList } from './product-list';

describe('ProductList', () => {
  let api: HttpTestingController;
  let fixture: ComponentFixture<ProductList>;
  let page: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
      deferBlockBehavior: DeferBlockBehavior.Manual,
    });
    api = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ProductList);
    page = fixture.nativeElement;
    TestBed.tick();
  });

  it('shows the products from the server', async () => {
    api.expectOne('/api/products?q=').flush([MUG]);
    await fixture.whenStable();

    expect(page.textContent).toContain('Ceramic Mug');
  });

  it('offers another try when the server is down', async () => {
    api.expectOne('/api/products?q=').flush(null, { status: 500, statusText: 'Server Error' });
    await fixture.whenStable();
    expect(page.querySelector('[role=alert]')?.textContent).toContain(
      'We cannot show the products',
    );

    page.querySelector<HTMLButtonElement>('[role=alert] button')?.click();
    TestBed.tick();
    api.expectOne('/api/products?q=').flush([MUG]);
    await fixture.whenStable();

    expect(page.textContent).toContain('Ceramic Mug');
  });
});
