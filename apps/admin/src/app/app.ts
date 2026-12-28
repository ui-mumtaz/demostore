import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterLink, RouterOutlet],
  selector: 'admin-root',
  template: `
    <header class="top-bar">
      <h1>DemoStore Admin</h1>
      <nav>
        <a routerLink="/">Stock</a>
        <a routerLink="/orders">Orders</a>
      </nav>
    </header>
    <main><router-outlet /></main>
  `,
  styles: 'nav { display: flex; gap: 1rem } nav a { color: white }',
})
export class App {}
