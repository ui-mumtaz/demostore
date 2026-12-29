import { Component, ElementRef, input, model, output, viewChild } from '@angular/core';

let nextId = 1;

@Component({
  selector: 'app-text-field',
  styles: `
    :host {
      display: grid;
      gap: var(--space-1);
    }
    label {
      font-weight: 600;
    }
    input {
      padding: var(--space-2);
      font: inherit;
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
    }
    input:focus-visible {
      outline: 3px solid var(--color-focus);
    }
    input[aria-invalid='true'] {
      border: 2px solid var(--color-danger);
    }
    p {
      margin: 0;
      color: var(--color-danger);
    }
  `,
  template: `
    <label [for]="id">{{ label() }}</label>
    <input
      #box
      [id]="id"
      [value]="value()"
      [attr.aria-invalid]="error() ? true : null"
      [attr.aria-describedby]="error() ? id + '-error' : null"
      (input)="value.set(box.value)"
      (blur)="touch.emit()"
    />
    @if (error()) {
      <p [id]="id + '-error'">{{ error() }}</p>
    }
  `,
})
export class TextField {
  readonly label = input.required<string>();
  readonly error = input('');
  readonly value = model('');
  readonly touch = output<void>();
  protected readonly id = `text-field-${nextId++}`;
  private readonly box = viewChild.required<ElementRef<HTMLInputElement>>('box');

  /** Signal Forms calls this to move the cursor to an invalid field. */
  focus(options?: FocusOptions): void {
    this.box().nativeElement.focus(options);
  }
}
