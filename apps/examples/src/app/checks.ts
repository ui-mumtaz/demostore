import { ChangeDetectionStrategy, Component, ElementRef, signal, viewChild } from '@angular/core';
import { Button } from '@demostore/ui';

// The template calls countCheck(), so we see every check of this component.
@Component({
  // eslint-disable-next-line @angular-eslint/prefer-on-push-component-change-detection -- only for this test
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-eager-box',
  template: `<p>Eager, checked: <b #counter>0</b></p>
    {{ countCheck() }}`,
})
export class EagerBox {
  private readonly counter = viewChild.required<ElementRef<HTMLElement>>('counter');
  private checks = 0;

  protected countCheck(): string {
    this.checks++;
    queueMicrotask(() => (this.counter().nativeElement.textContent = String(this.checks)));
    return '';
  }
}

@Component({
  selector: 'app-on-push-box',
  template: `<p>OnPush, checked: <b #counter>0</b></p>
    {{ countCheck() }}`,
})
export class OnPushBox {
  private readonly counter = viewChild.required<ElementRef<HTMLElement>>('counter');
  private checks = 0;

  protected countCheck(): string {
    this.checks++;
    queueMicrotask(() => (this.counter().nativeElement.textContent = String(this.checks)));
    return '';
  }
}

@Component({
  imports: [Button, EagerBox, OnPushBox],
  selector: 'app-checks',
  template: `
    <section class="page">
      <h2>Who gets checked?</h2>
      <p>Clicks in the parent: {{ clicks() }}</p>
      <button appButton type="button" (click)="click()">Click in the parent</button>
      <app-eager-box />
      <app-on-push-box />
    </section>
  `,
})
export class Checks {
  protected readonly clicks = signal(0);

  protected click(): void {
    this.clicks.update((clicks) => clicks + 1);
  }
}
