import { APP_INITIALIZER, NgModule, Optional, SkipSelf } from '@angular/core';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthGuardService } from './auth/auth.guard';
import { AuthService } from './auth/auth.service';
import { ConfigService } from './config/config.service';
import { AuthInterceptor } from './http/auth.interceptor';

export function initializeRuntimeConfig(config: ConfigService): () => Promise<void> {
  return () => config.load();
}

@NgModule({
  providers: [
    AuthService,
    AuthGuardService,
    ConfigService,
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
    {
      provide: APP_INITIALIZER,
      useFactory: initializeRuntimeConfig,
      deps: [ConfigService],
      multi: true,
    },
  ],
})
export class CoreModule {
  constructor(@Optional() @SkipSelf() parentModule: CoreModule | null) {
    if (parentModule) {
      throw new Error('CoreModule should only be imported by AppModule.');
    }
  }
}
