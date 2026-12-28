import { Component, inject } from '@angular/core';
import { FormArray, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

// The phone list again, written with Reactive Forms. You will meet this style in many projects.
@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-reactive-phones',
  template: `
    <section class="page">
      <h2>Phone numbers with Reactive Forms</h2>
      <form class="form" [formGroup]="checkout">
        <div class="form" formArrayName="phones">
          @for (phone of phones.controls; track phone; let i = $index) {
            <input type="tel" [formControlName]="i" [attr.aria-label]="'Phone number ' + (i + 1)" />
            @if (phone.touched && phone.hasError('required')) {
              <p class="field-error">Please enter a phone number.</p>
            }
          }
        </div>
        <button type="button" (click)="addPhone()">Add another number</button>
      </form>
    </section>
  `,
})
export class ReactivePhones {
  private readonly builder = inject(NonNullableFormBuilder);
  protected readonly checkout = this.builder.group({
    phones: this.builder.array([this.createPhone()]),
  });

  protected get phones(): FormArray {
    return this.checkout.controls.phones;
  }

  protected addPhone(): void {
    this.phones.push(this.createPhone());
  }

  private createPhone() {
    return this.builder.control('', Validators.required);
  }
}
