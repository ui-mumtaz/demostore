import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, DeferBlockBehavior, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { FakeEventSource } from '../testing/fake-event-source';
import { MUG } from '../testing/products';
import { ProductList } from './product-list';

describe('ProductList', () => {
  let api: HttpTestingController;
  let fixture: ComponentFixture<ProductList>;
  let page: HTMLElement;

  beforeEach(() => {
    vi.stubGlobal('EventSource', FakeEventSource);
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
      deferBlockBehavior: DeferBlockBehavior.Manual,
    });
    api = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ProductList);
    page = fixture.nativeElement;
    TestBed.tick();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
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

  it('searches after a short pause', async () => {
    vi.useFakeTimers();
    api.expectOne('/api/products?q=').flush([MUG]);
    const box = page.querySelector<HTMLInputElement>('#search') as HTMLInputElement;

    box.value = 'mug';
    box.dispatchEvent(new Event('input'));
    await vi.advanceTimersByTimeAsync(300);
    TestBed.tick();

    api.expectOne('/api/products?q=mug').flush([MUG]);
  });
});
