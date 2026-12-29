import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Review } from '@demostore/models';
import { ProductReviews } from './product-reviews';

const URL = '/api/products/2/reviews';
const REVIEW: Review = { id: 1, productId: 2, name: 'Sara', stars: 4, text: 'Keeps tea warm.' };

describe('ProductReviews', () => {
  let api: HttpTestingController;
  let fixture: ComponentFixture<ProductReviews>;
  let page: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    api = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ProductReviews);
    fixture.componentRef.setInput('productId', 2);
    page = fixture.nativeElement;
    document.body.append(page); // Needed to see where the cursor is.
    TestBed.tick();
  });

  afterEach(() => {
    api.verify();
    page.remove();
  });

  function field(label: string): HTMLInputElement {
    const found = [...page.querySelectorAll('label')].find(
      (item) => item.textContent?.trim() === label,
    ) as HTMLLabelElement;
    return found.control as HTMLInputElement;
  }

  function type(label: string, value: string): void {
    field(label).value = value;
    field(label).dispatchEvent(new Event('input'));
  }

  function fillIn(): void {
    type('Your name', 'Sara');
    field('4 stars').click();
    type('Your review', 'Keeps tea warm.');
  }

  function send(): void {
    page.querySelector<HTMLButtonElement>('button[type=submit]')?.click();
    TestBed.tick();
  }

  async function load(reviews: Review[]): Promise<void> {
    api.expectOne(URL).flush(reviews);
    await fixture.whenStable();
  }

  it('shows that the reviews are loading, then the reviews', async () => {
    expect(page.textContent).toContain('Loading the reviews');

    await load([REVIEW]);

    expect(page.textContent).toContain('Sara');
    expect(page.textContent).toContain('4 out of 5 stars');
    expect(page.textContent).toContain('Keeps tea warm.');
  });

  it('says when there are no reviews', async () => {
    await load([]);

    expect(page.textContent).toContain('No reviews yet');
  });

  it('offers another try when loading fails', async () => {
    api.expectOne(URL).flush(null, { status: 500, statusText: 'Server Error' });
    await fixture.whenStable();
    expect(page.querySelector('[role=alert]')?.textContent).toContain('We cannot show the reviews');

    page.querySelector<HTMLButtonElement>('[role=alert] button')?.click();
    TestBed.tick();
    await load([REVIEW]);

    expect(page.textContent).toContain('Keeps tea warm.');
  });

  it('asks for the missing fields and moves to the first one', async () => {
    await load([]);

    send();
    await fixture.whenStable();

    expect(page.textContent).toContain('Please enter your name.');
    expect(page.textContent).toContain('Please choose 1 to 5 stars.');
    expect(page.textContent).toContain('Please write your review.');
    expect(document.activeElement).toBe(field('Your name'));
    api.expectNone(URL);
  });

  it('shows the error when the customer leaves an empty field', async () => {
    await load([]);

    field('Your name').focus();
    field('Your name').blur();
    await fixture.whenStable();

    expect(page.textContent).toContain('Please enter your name.');
  });

  it('sends a review once, shows it and empties the form', async () => {
    await load([]);
    fillIn();

    send();
    send();
    const request = api.expectOne({ method: 'POST', url: URL });
    expect(request.request.body).toEqual({ name: 'Sara', stars: 4, text: 'Keeps tea warm.' });
    request.flush(REVIEW);
    await vi.waitFor(() => expect(page.textContent).toContain('Thank you for your review.'));

    expect(page.textContent).toContain('4 out of 5 stars');
    expect(field('Your name').value).toBe('');
    expect(field('4 stars').checked).toBe(false);
    expect(page.textContent).not.toContain('Please enter your name.');
  });

  it('keeps the text and shows an error when saving fails', async () => {
    await load([]);
    fillIn();

    send();
    api.expectOne(URL).flush(null, { status: 500, statusText: 'Server Error' });
    await vi.waitFor(() => expect(page.textContent).toContain('We could not save your review'));

    expect(field('Your review').value).toBe('Keeps tea warm.');
  });
});
