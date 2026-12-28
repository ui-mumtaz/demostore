import { Component } from '@angular/core';

@Component({
  selector: 'app-card',
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
      padding: var(--space-3);
      background: var(--color-surface);
      border-radius: var(--radius);
      box-shadow: 0 2px 10px rgb(15 23 42 / 10%);
    }
  `,
  template: '<ng-content />',
})
export class Card {}
