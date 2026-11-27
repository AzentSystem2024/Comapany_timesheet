
import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';



@Component({
  selector: 'app-card-auth',
  templateUrl: './card-auth.component.html',
  styleUrls: ['./card-auth.component.scss'] })
export class CardAuthComponent {
  @Input()
  title!: string;

  @Input()
  description!: string;

  constructor(private router: Router) {}

  get isResetPasswordPage(): boolean {
    return (
      this.router.url.includes('reset-password') ||
      this.router.url.includes('two-step-verification')
    );
  }

  get isCreateAccountPage(): boolean {
    return this.router.url.includes('create-account');
  }
  
  redirectToLogin() {
    this.router.navigateByUrl('auth/login');
  }
}
