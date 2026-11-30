import { Component, NgModule } from '@angular/core';
import { DxButtonModule } from 'devextreme-angular';


import { SharedModule } from 'src/app/shared/shared.module';

@Component({
  selector: 'app-reset-password-form',
  templateUrl: './reset-password-form.component.html',
  styleUrls: ['./reset-password-form.component.scss']
})
export class AppResetPasswordComponent {

}

@NgModule({
  imports: [
    SharedModule,
    DxButtonModule
  ],
  providers: [],
  exports: [AppResetPasswordComponent],
  declarations: [AppResetPasswordComponent],
})
export class AppResetPasswordModule { }

