import { APP_INITIALIZER, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { LayoutsModule } from './layouts';
import { LibraryModule } from './components/library/library.module';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';

import { RouteReuseStrategy } from '@angular/router';
import { CustomReuseStrategy } from './custom-reuse-strategy';
import { AuthInterceptor } from './core/interceptors/auth.interceptor';
import { ConfigService } from './core/configuration/app-configuration.service';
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
    AppRoutingModule,
    HttpClientModule,
    AuthFeatureModule,
    ProfileFeatureModule,
  ],
  providers: [
    { provide: RouteReuseStrategy, useClass: CustomReuseStrategy },
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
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
