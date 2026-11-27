import { Component, Input, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SingleCardModule } from 'src/app/layouts/single-card/single-card.component';

@Component({
  selector: 'app-auth-layout',
  templateUrl: './auth-layout.component.html',
  styleUrls: ['./auth-layout.component.scss'],
})
export class AuthLayoutComponent {
  @Input() title = '';
  @Input() description = '';
}

@NgModule({
  imports: [CommonModule, SingleCardModule],
  declarations: [AuthLayoutComponent],
  exports: [AuthLayoutComponent],
})
export class AuthLayoutModule {}
