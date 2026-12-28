import { Component, computed, signal } from '@angular/core';

// The solutions of the three update bugs.
@Component({
  selector: 'app-bug-one',
  template: `<p>
    1. Price: {{ product().price }}
    <button type="button" (click)="raiseLater()">Raise the price in one second</button>
  </p>`,
})
export class BugOne {
  protected readonly product = signal({ name: 'Mug', price: 10 });

  protected raiseLater(): void {
    setTimeout(() => {
      this.product.update((product) => {
        return { ...product, price: product.price + 1 };
      });
    }, 1000);
  }
}

@Component({
  selector: 'app-bug-two',
  template: `<p>2. {{ status() }} <button type="button" (click)="save()">Save</button></p>`,
})
export class BugTwo {
  protected readonly status = signal('Not saved');

  protected async save(): Promise<void> {
    await new Promise((done) => setTimeout(done, 1000));
    this.status.set('Saved');
  }
}

@Component({
  selector: 'app-bug-three',
  template: `<p>
    3. {{ quantity() }} mugs cost {{ total() }}
    <button type="button" (click)="add()">One more</button>
  </p>`,
})
export class BugThree {
  protected readonly quantity = signal(1);
  protected readonly total = computed(() => this.quantity() * 10);

  protected add(): void {
    this.quantity.update((quantity) => quantity + 1);
  }
}

@Component({
  imports: [BugOne, BugTwo, BugThree],
  selector: 'app-update-bugs',
  template: `
    <section class="page">
      <h2>Three update bugs</h2>
      <app-bug-one />
      <app-bug-two />
      <app-bug-three />
    </section>
  `,
})
export class UpdateBugs {}
