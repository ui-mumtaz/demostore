import { Service, signal } from '@angular/core';

export interface StockChange {
  id: number;
  text: string;
}

// Pretends to be news from the warehouse. Chapter 20 uses a real connection.
@Service()
export class StockFeed {
  readonly changes = signal<StockChange[]>([]);
  private nextId = 1;

  start(): () => void {
    const timer = setInterval(() => this.receive(), 2000);
    return () => clearInterval(timer);
  }

  private receive(): void {
    const id = this.nextId++;
    const change = { id, text: `Ceramic Mug: ${25 - id} left` };
    this.changes.update((changes) => [...changes, change]);
  }
}
