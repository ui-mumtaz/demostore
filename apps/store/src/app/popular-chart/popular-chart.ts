import {
  afterNextRender,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { Chart } from 'chart.js/auto';

// Demo numbers. A real shop would load them from the server.
const SOLD = { Backpack: 42, Mug: 65, Lamp: 18, Notebooks: 51, Bottle: 37, Cap: 24 };

@Component({
  selector: 'app-popular-chart',
  styles: ':host { display: block; position: relative; height: 260px; }',
  template: '<canvas #canvas role="img" aria-label="Most sold this week: Mug, 65 pieces"></canvas>',
})
export class PopularChart {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const chart = new Chart(this.canvas().nativeElement, {
        type: 'bar',
        data: {
          labels: Object.keys(SOLD),
          datasets: [
            { label: 'Sold this week', data: Object.values(SOLD), backgroundColor: '#6d28d9' },
          ],
        },
        options: { maintainAspectRatio: false },
      });
      destroyRef.onDestroy(() => chart.destroy());
    });
  }
}
