# Rules for this project

- Angular 22 without Zone.js. Keep state in signals. Never change an array or an object in place, create a new one.
- Load data with `httpResource` in a `@Service()` in `libs/shared/data`. Components never call `HttpClient`.
- Forms use Signal Forms (`@angular/forms/signals`). Look at `apps/store/src/app/checkout-page` first.
- Use `appButton`, `app-card` and `app-text-field` from `@demostore/ui`. Do not write new buttons or fields.
- Colors and spaces come from `libs/shared/ui/src/tokens.css`. No color codes in components.
- Every page that loads data shows four states: loading, error with "Try again", empty, and data.
- A button that saves something works only once per click and shows an error when saving fails.
- Every field has a label. Everything works with the keyboard.
- Do not add packages. Ask first.
- Try every form with the keyboard only: leave a field empty, send it, and look where the cursor is.
- Long texts use `app-text-field` with `[lines]="4"`.
