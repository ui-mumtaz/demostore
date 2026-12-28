import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterLink, RouterOutlet],
  selector: 'app-root',
  template: `
    <header class="top-bar">
      <h1>DemoStore Examples</h1>
      <nav>
        <a routerLink="/checks">Who gets checked?</a>
        <a routerLink="/live-stock">Live stock</a>
        <a routerLink="/update-bugs">Three update bugs</a>
        <a routerLink="/reactive-phones">Reactive Forms</a>
        <a routerLink="/classic-orders">Classic Store</a>
      </nav>
    </header>
    <main><router-outlet /></main>
  `,
  styles: 'nav { display: flex; flex-wrap: wrap; gap: 1rem } nav a { color: white }',
})
export class App {}
