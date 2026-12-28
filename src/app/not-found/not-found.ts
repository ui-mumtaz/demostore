import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-not-found',
  template: `
    <section class="page">
      <h2>Page not found</h2>
      <p>This page does not exist. <a routerLink="/">Go back to the store</a></p>
    </section>
  `,
})
export class NotFound {}
