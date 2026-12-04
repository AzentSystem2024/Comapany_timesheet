import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { AuthService } from './auth.service';
import { ConfigService } from '../config/config.service';

describe('AuthService session lifecycle', () => {
  let service: AuthService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        AuthService,
        { provide: ConfigService, useValue: { apiBaseUrl: 'https://api.example.test/api/' } },
      ],
    });
    service = TestBed.inject(AuthService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
    TestBed.resetTestingModule();
    localStorage.clear();
    sessionStorage.clear();
  });

  it('starts unauthenticated when no session token exists', () => {
    expect(service.isAuthenticated).toBeFalse();
    service.isLoggedIn().subscribe((loggedIn) => expect(loggedIn).toBeFalse());
  });

  it('does not report success from the removed recovery-link password stub', async () => {
    const result = await service.changePassword('new-password', 'recovery-code');

    expect(result.isOk).toBeFalse();
    expect(result.message).toContain('recovery link');
  });

  it('restores the user, menu, and session from existing storage keys', async () => {
    const userData = { LoginName: 'jdoe', EmailID: 'jdoe@example.test', Token: 'opaque-token' };
    const menus = [{ Name: 'Timesheet' }];
    localStorage.setItem('logData', JSON.stringify(userData));
    localStorage.setItem('sidemenuItems', JSON.stringify(menus));
    sessionStorage.setItem('AuthToken', 'opaque-token');
    sessionStorage.setItem('loginName', 'jdoe');

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        AuthService,
        { provide: ConfigService, useValue: { apiBaseUrl: 'https://api.example.test/api/' } },
      ],
    });
    service = TestBed.inject(AuthService);
    httpTestingController = TestBed.inject(HttpTestingController);

    expect(service.isAuthenticated).toBeTrue();
    expect((await service.getUser()).data).toEqual({
      email: 'jdoe@example.test',
      name: 'jdoe',
      avatarUrl: undefined,
    });
    service.getMenuData().subscribe((value) => expect(value).toEqual(menus));
  });

  it('clears an expired JWT session but leaves unrelated browser storage intact', () => {
    const expiredPayload = btoa(JSON.stringify({ exp: 1 }));
    sessionStorage.setItem('AuthToken', `header.${expiredPayload}.signature`);
    sessionStorage.setItem('loginName', 'expired-user');
    localStorage.setItem('logData', JSON.stringify({ LoginName: 'expired-user' }));
    localStorage.setItem('userPreference', 'compact');

    expect(service.isAuthenticated).toBeFalse();
    expect(sessionStorage.getItem('AuthToken')).toBeNull();
    expect(sessionStorage.getItem('loginName')).toBeNull();
    expect(localStorage.getItem('logData')).toBeNull();
    expect(localStorage.getItem('userPreference')).toBe('compact');
  });

  it('stores and clears the established session keys without clearing other data', () => {
    localStorage.setItem('userPreference', 'compact');
    const employee = { id: 42, loginName: 'jdoe', name: 'Jane', email: 'jdoe@example.test', isAdministrator: true };

    service.storeSession({ success: true, data: { user: employee, accessToken: 'opaque-token' } });

    expect(sessionStorage.getItem('AuthToken')).toBe('opaque-token');
    expect(JSON.parse(localStorage.getItem('logData')!).isAdmin).toBeTrue();
    expect(localStorage.getItem('Token')).toBe(JSON.stringify('opaque-token'));
    expect(JSON.parse(localStorage.getItem('sidemenuItems')!).some((item: any) => item.path === 'employee-master')).toBeTrue();
    expect(service.isAuthenticated).toBeTrue();

    service.clearSession();

    expect(sessionStorage.getItem('AuthToken')).toBeNull();
    expect(localStorage.getItem('logData')).toBeNull();
    expect(localStorage.getItem('userPreference')).toBe('compact');
    expect(service.isAuthenticated).toBeFalse();
  });

  it('keeps the existing login request endpoint and payload', () => {
    service.logIn('jdoe', 'secret', false).subscribe();

    const request = httpTestingController.expectOne('https://api.example.test/api/Employee/login');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ loginName: 'jdoe', password: 'secret' });
    request.flush({ success: true, data: { requiresMfa: true, challengeToken: 'temporary-token' } });
  });

  it('keeps the existing server-side MFA setup and verification contracts', () => {
    service.get2FASetupInfo('temporary-token').subscribe();
    const setupRequest = httpTestingController.expectOne('https://api.example.test/api/Employee/setup-2fa');
    expect(setupRequest.request.method).toBe('GET');
    expect(setupRequest.request.headers.get('Authorization')).toBe('Bearer temporary-token');
    setupRequest.flush({ success: true, data: { secret: 'setup-secret' } });

    service.verify2FA('temporary-token', '123456', 'setup-secret').subscribe();
    const verifyRequest = httpTestingController.expectOne('https://api.example.test/api/Employee/verify-login-2fa');
    expect(verifyRequest.request.method).toBe('POST');
    expect(verifyRequest.request.headers.get('Authorization')).toBe('Bearer temporary-token');
    expect(verifyRequest.request.body).toEqual({
      challengeToken: 'temporary-token',
      code: '123456',
      setupSecret: 'setup-secret',
    });
    verifyRequest.flush({ success: true, data: { accessToken: 'session-token' } });
  });

  it('sends a camel-case required-password-change request', () => {
    service.changePasswordTemp('challenge', {
      userId: 22, currentPassword: 'old', newPassword: 'new', isTwoFactorEnabled: false,
    }).subscribe();
    const request = httpTestingController.expectOne('https://api.example.test/api/Employee/change-required-password');
    expect(request.request.body).toEqual({
      userId: 22, currentPassword: 'old', newPassword: 'new',
      isTwoFactorEnabled: false, challengeToken: 'challenge',
    });
    request.flush({ success: true });
  });

  it('sends the established logout payload and clears auth state on completion', () => {
    service.storeSession({ data: { user: { id: 42, loginName: 'jdoe', isAdministrator: false }, accessToken: 'session-token' } });

    service.logOut().subscribe();

    const request = httpTestingController.expectOne('https://api.example.test/api/Employee/logout');
    expect(request.request.body).toBeNull();
    request.flush({ success: true });
    expect(sessionStorage.getItem('AuthToken')).toBeNull();
    expect(localStorage.getItem('logData')).toBeNull();
  });

  it('clears local auth state even when the logout API fails', () => {
    service.storeSession({ data: { user: { id: 42, loginName: 'jdoe', isAdministrator: false }, accessToken: 'session-token' } });

    service.logOut().subscribe({ error: () => undefined });

    const request = httpTestingController.expectOne('https://api.example.test/api/Employee/logout');
    request.flush({}, { status: 500, statusText: 'Server Error' });
    expect(sessionStorage.getItem('AuthToken')).toBeNull();
    expect(localStorage.getItem('logData')).toBeNull();
  });
});
