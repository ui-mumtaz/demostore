import { Component, inject, input, signal } from '@angular/core';
import { form, FormField, FormRoot, required, validate } from '@angular/forms/signals';
import { Reviews } from '@demostore/data';
import { Review } from '@demostore/models';
import { Button, Card, TextField } from '@demostore/ui';
import { FieldErrors } from '../field-errors/field-errors';

const EMPTY = { name: '', stars: '', text: '' };

@Component({
  imports: [Button, Card, FieldErrors, FormField, FormRoot, TextField],
  selector: 'app-product-reviews',
  templateUrl: './product-reviews.html',
  styleUrl: './product-reviews.css',
})
export class ProductReviews {
  private readonly api = inject(Reviews);

  readonly productId = input.required<number>();
  protected readonly reviews = this.api.list(this.productId);
  protected readonly starChoices = [1, 2, 3, 4, 5];
  private reviewKey = crypto.randomUUID();
  protected readonly saved = signal(false);
  protected readonly saveFailed = signal(false);

  // Radio buttons hold text, so the stars become a number only when we send them.
  protected readonly model = signal(EMPTY);

  protected readonly reviewForm = form(
    this.model,
    (path) => {
      validate(path.name, ({ value }) =>
        value().trim() ? null : { kind: 'required', message: 'Please enter your name.' },
      );
      required(path.stars, { message: 'Please choose 1 to 5 stars.' });
      validate(path.text, ({ value }) =>
        value().trim() ? null : { kind: 'required', message: 'Please write your review.' },
      );
    },
    {
      submission: {
        action: async () => {
          this.saved.set(false);
          this.saveFailed.set(false);
          const { name, stars, text } = this.model();
          try {
            const review = await this.api.add(
              this.productId(),
              { name, stars: Number(stars), text },
              this.reviewKey,
            );
            this.reviewKey = crypto.randomUUID();
            this.show(review);
            this.reviewForm().reset(EMPTY);
            this.saved.set(true);
          } catch {
            this.saveFailed.set(true);
          }
        },
        onInvalid: (field) => {
          field().errorSummary()[0]?.fieldTree().focusBoundControl();
        },
      },
    },
  );

  protected firstError(field: 'name' | 'text'): string {
    const state = this.reviewForm[field]();
    return state.touched() ? (state.errors()[0]?.message ?? '') : '';
  }

  private show(review: Review): void {
    if (this.reviews.hasValue()) {
      this.reviews.update((reviews) => [...(reviews ?? []), review]);
    } else {
      this.reviews.reload();
    }
  }
}
