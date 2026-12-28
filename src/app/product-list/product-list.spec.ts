import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProductList } from './product-list';

describe('ProductList', () => {
  it('starts without an error', () => {
    TestBed.configureTestingModule({
      providers: [provideRouter([])],
    });
    const fixture = TestBed.createComponent(ProductList);
    TestBed.tick();

    expect(fixture.componentInstance).toBeTruthy();
  });
});
