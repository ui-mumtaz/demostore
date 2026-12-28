import { Component, input } from '@angular/core';

@Component({
  selector: 'button[appButton]',
  host: { '[class]': 'variant()' },
  styles: `
    :host {
      padding: var(--space-2) var(--space-3);
      font: inherit;
      font-weight: 600;
      color: var(--color-on-brand);
      background: var(--color-brand);
      border: 2px solid var(--color-brand);
      border-radius: var(--radius);
      cursor: pointer;
    }
    :host(:hover) {
      background: var(--color-brand-dark);
    }
    :host(:focus-visible) {
      outline: 3px solid var(--color-focus);
      outline-offset: 2px;
    }
    :host(.secondary) {
      color: var(--color-brand);
      background: var(--color-surface);
    }
    :host(:disabled) {
      opacity: 0.55;
      cursor: not-allowed;
    }
  `,
  template: '<ng-content />',
})
export class Button {
  readonly variant = input<'primary' | 'secondary'>('primary');
}
