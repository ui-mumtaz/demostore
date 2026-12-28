import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-admin-offline',
  template: `
    <section class="page" role="alert">
      <h2>The admin area is not available right now.</h2>
      <p>The store still works. <a routerLink="/">Back to the products</a></p>
    </section>
  `,
})
export class AdminOffline {}
