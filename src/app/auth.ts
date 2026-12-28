import { Service, signal } from '@angular/core';

// A fake login for this course. A real app asks a server.
@Service()
export class Auth {
  readonly userName = signal<string | null>(null);

  logIn(name: string): void {
    this.userName.set(name);
  }

  logOut(): void {
    this.userName.set(null);
  }
}
