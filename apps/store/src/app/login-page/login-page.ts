import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../auth';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.html',
})
export class LoginPage {
  private readonly auth = inject(Auth);
  private readonly router = inject(Router);

  readonly returnUrl = input('/');

  protected logIn(): void {
    this.auth.logIn('Sara');
    this.router.navigateByUrl(this.returnUrl() ?? '/');
  }
}
