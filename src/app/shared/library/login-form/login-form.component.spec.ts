import { of } from 'rxjs';
import { LoginFormComponent } from './login-form.component';

describe('LoginFormComponent initialization', () => {
  let component: LoginFormComponent;
  let auth: any;
  let loader: any;
  let attemptLogin: jasmine.Spy;

  beforeEach(() => {
    auth = {
      testConnection: () => of({ status: 200, body: { success: true } }),
      initializeProject: jasmine.createSpy('initializeProject'),
    };
    loader = { triggerLoadComponent: jasmine.createSpy('triggerLoadComponent') };
    component = new LoginFormComponent(auth, {} as any, { isDark: of(false) } as any, loader,
      {} as any, {} as any, { get_version: () => '1' } as any, {} as any);
    component.formData = { username: 'jane', password: 'secret' };
    attemptLogin = spyOn<any>(component, 'attemptLogin').and.resolveTo();
  });

  it('continues to login for the deployed legacy customer-info success response', async () => {
    auth.initializeProject.and.returnValue(of({ flag: 1, message: 'Success' }));
    await component.onSubmit({ preventDefault: () => undefined } as Event);
    expect(attemptLogin).toHaveBeenCalledWith('jane', 'secret', false);
  });

  it('continues to login for the standard customer-info success envelope', async () => {
    auth.initializeProject.and.returnValue(of({ success: true, data: { status: 'Success' } }));
    await component.onSubmit({ preventDefault: () => undefined } as Event);
    expect(attemptLogin).toHaveBeenCalled();
  });

  it('does not continue when the customer-info response explicitly fails', async () => {
    auth.initializeProject.and.returnValue(of({ success: false, flag: 1, message: 'Unavailable' }));
    spyOn<any>(component, 'showNotify');
    await component.onSubmit({ preventDefault: () => undefined } as Event);
    expect(attemptLogin).not.toHaveBeenCalled();
    expect(loader.triggerLoadComponent).toHaveBeenCalledWith(false);
  });
});

describe('LoginFormComponent standard authentication response', () => {
  let component: LoginFormComponent;
  let auth: any;
  const user = { id: 22, name: 'Jane', isAdministrator: false };

  beforeEach(() => {
    auth = {
      testConnection: () => of({ status: 200, body: { success: true } }),
      initializeProject: () => of({ success: true }),
      logIn: jasmine.createSpy('logIn'),
      verify2FA: jasmine.createSpy('verify2FA'),
      storeSession: jasmine.createSpy('storeSession'),
    };
    component = new LoginFormComponent(auth, {} as any, { isDark: of(false) } as any,
      { triggerLoadComponent: () => undefined } as any, {} as any, {} as any,
      { get_version: () => '1' } as any, {} as any);
    component.formData = { username: 'jane', password: 'secret' };
    spyOn(component, 'verify_PostOfficeCredencial_Data');
  });

  it('accepts the single-envelope login response with data.user', async () => {
    const response = { success: true, data: { user, accessToken: 'token' } };
    auth.logIn.and.returnValue(of(response));
    await component.onSubmit({ preventDefault: () => undefined } as Event);
    expect(auth.storeSession).toHaveBeenCalledWith(response);
    expect(component.verify_PostOfficeCredencial_Data).toHaveBeenCalled();
  });

  it('accepts data.user after MFA verification', () => {
    const response = { success: true, data: { user, accessToken: 'token' } };
    auth.verify2FA.and.returnValue(of(response));
    component.tempToken = 'challenge';
    component.otpCode = '123456';
    component.onVerifyOTP({ preventDefault: () => undefined } as Event);
    expect(auth.storeSession).toHaveBeenCalledWith(response);
    expect(component.verify_PostOfficeCredencial_Data).toHaveBeenCalled();
  });

  it('opens the MFA challenge without storing a session', async () => {
    auth.logIn.and.returnValue(of({ success: true, data: { user: null, accessToken: null,
      requiresMfa: true, challengeToken: 'challenge' } }));
    await component.onSubmit({ preventDefault: () => undefined } as Event);
    expect(component.is2FAState).toBeTrue();
    expect(component.tempToken).toBe('challenge');
    expect(auth.storeSession).not.toHaveBeenCalled();
  });
});
