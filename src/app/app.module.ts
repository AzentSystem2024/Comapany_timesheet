import { APP_INITIALIZER, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { DxSelectBoxModule } from 'devextreme-angular';
import { AppComponent } from './app.component';
import { LayoutsModule } from './layouts';
import { LibraryModule } from './components/library/library.module';
import { UtilsModule } from './components/utils/utils.module';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { AuthService, ScreenService, AppInfoService } from './services';
import { AppRoutingModule } from './app-routing.module';

import { ThemeService } from './services';
import { DxFormModule } from 'devextreme-angular';
import { ReactiveFormsModule } from '@angular/forms';
import { RouteReuseStrategy } from '@angular/router';
import { CustomReuseStrategy } from './custom-reuse-strategy';
import { AuthInterceptor } from './services/auth.interceptor';
import { ConfigService } from './services/config.service';
import { UiFoundationModule } from './components/ui/ui-foundation.module';
import { SharedModule } from './shared/shared.module';
import { AuthFeatureModule } from './features/auth/auth.module';
import { ProfileFeatureModule } from './features/profile/profile.module';

export function initializeApp(configService: ConfigService) {
  return () => configService.load(); 
}
@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    LayoutsModule,
    LibraryModule,
    UtilsModule,
    DxSelectBoxModule,
    DxFormModule,
    ReactiveFormsModule,
    AppRoutingModule,
    HttpClientModule,
    UiFoundationModule,
    SharedModule,
    AuthFeatureModule,
    ProfileFeatureModule,
  ],
  providers: [
    AuthService,
    ScreenService,
    AppInfoService,
    ThemeService,
    { provide: RouteReuseStrategy, useClass: CustomReuseStrategy },
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
    ConfigService,
    {
      provide: APP_INITIALIZER,
      useFactory: initializeApp,
      deps: [ConfigService],
      multi: true,
    },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
