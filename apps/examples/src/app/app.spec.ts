import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('DemoStore Examples', () => {
  it('shows its name and the way to its pages', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('h1')?.textContent).toBe('DemoStore Examples');
    expect(page.querySelector('nav')?.textContent).toContain('Live stock');
  });
});
