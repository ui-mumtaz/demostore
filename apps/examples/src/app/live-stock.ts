import { Button } from '@demostore/ui';
import { Component, DestroyRef, inject } from '@angular/core';
import { StockFeed } from '@demostore/data';

@Component({
  imports: [Button],
  selector: 'app-live-stock',
  template: `
    <section class="page">
      <h2>News from the warehouse</h2>
      <ul class="lines">
        @for (change of feed.changes(); track change.id) {
          <li>{{ change.text }}</li>
        } @empty {
          <li>No changes yet.</li>
        }
      </ul>
      <button appButton type="button" (click)="logChanges()">Write to console</button>
    </section>
  `,
})
export class LiveStock {
  protected readonly feed = inject(StockFeed);

  constructor() {
    inject(DestroyRef).onDestroy(this.feed.start());
  }

  protected logChanges(): void {
    console.log(this.feed.changes().length, 'changes in the data');
  }
}
