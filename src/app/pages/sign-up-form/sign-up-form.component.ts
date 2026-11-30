import { Component, NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';


@Component({
  selector: 'app-sign-up-form',
  templateUrl: './sign-up-form.component.html',
  styleUrls: ['./sign-up-form.component.scss']
})
export class AppSignUpComponent {

  defaultLink = '/sign-in-form';

  buttonLink = '/sign-up-form';

  constructor() { }
}

@NgModule({
  imports: [
    SharedModule,
  ],
  providers: [],
  exports: [AppSignUpComponent],
  declarations: [AppSignUpComponent],
})
export class AppSignUpComponentModule { }

