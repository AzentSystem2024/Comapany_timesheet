import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, finalize } from 'rxjs';
import { ConfigService } from '../config/config.service';

export interface IUser {
  email: string;
  name?: string;
  avatarUrl?: string;
}

export interface IResponse {
  isOk: boolean;
  data?: IUser | null;
  message?: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private loggedin = new BehaviorSubject<boolean>(false);
  private menuData = new BehaviorSubject<any>(null);

  SideMenu: any;
  private _user: IUser | null = null;
  UserData: any;

  constructor(
    private http: HttpClient,
    private config: ConfigService,
  ) {
    this.UserData = this.readStoredUserData();
    this._user = this.mapUser(this.UserData);
    try {
      this.menuData.next(JSON.parse(localStorage.getItem('sidemenuItems') || 'null'));
    } catch {
      this.menuData.next(null);
    }
    this.loggedin.next(this.isTokenValid);
  }

  private get BaseURL(): string {
    return this.config.apiBaseUrl;
  }

  get loginName(): string {
    return sessionStorage.getItem('loginName') || '';
  }

  set loginName(value: string) {
    sessionStorage.setItem('loginName', value);
  }

  get loggedIn(): boolean {
    return this.isTokenValid;
  }

  get isTokenValid(): boolean {
    try {
      const token = sessionStorage.getItem('AuthToken');
      if (!token) return false;

      const expiresAt = this.getTokenExpiry(token);
      if (expiresAt !== null && expiresAt <= Date.now() / 1000) {
        this.clearSession();
        return false;
      }
      return true;
    } catch {
      return false;
    }
  }

  get isAuthenticated(): boolean {
    return this.isTokenValid;
  }

  setUserData(data: any) {
    this.UserData = data;
    this._user = this.mapUser(data);
    this.loggedin.next(this.isTokenValid);
  }

  getUserData() {
    return this.UserData;
  }

  storeSession(response: any): void {
    const { data, menus } = response;

    sessionStorage.setItem('loginName', data.LoginName);
    sessionStorage.setItem('UserID', data.UserID);
    sessionStorage.setItem('UserPhoto', data.PhotoFile);
    sessionStorage.setItem('AuthToken', data.Token);

    localStorage.setItem('logData', JSON.stringify(data));
    localStorage.setItem('Token', JSON.stringify(data.Token));
    localStorage.setItem('sidemenuItems', JSON.stringify(menus));

    this.menuData.next(menus);
    this.setUserData(data);
  }

  clearSession(): void {
    [
      'loginName',
      'UserID',
      'UserPhoto',
      'AuthToken',
    ].forEach((key) => sessionStorage.removeItem(key));

    ['logData', 'Token', 'sidemenuItems'].forEach((key) =>
      localStorage.removeItem(key),
    );

    this.UserData = null;
    this._user = null;
    this.menuData.next(null);
    this.loggedin.next(false);
  }

  getIPAddress() {
    return this.http.get('https://api.ipify.org/?format=json');
  }

  testConnection() {
    return this.http.get<any>(`${this.BaseURL}test`, { observe: 'response' });
  }

  initializeProject(version: any) {
    const data = {
      ProductVersion: version,
    };
    return this.http.post(`${this.BaseURL}CustomerInfo/getinfo`, data);
  }

  logIn(username: any, password: any, forcelogin: any) {
    const API_URL = `${this.BaseURL}Employee/login`;
    const ReqBody = {
      LoginName: username,
      Password: password,
    };
    return this.http.post<any>(API_URL, ReqBody);
  }

  get2FASetupInfo(tempToken: string) {
    const API_URL = `${this.BaseURL}Employee/setup-2fa`;
    return this.http.get<any>(API_URL, {
      headers: { Authorization: `Bearer ${tempToken}` }
    });
  }

  verify2FA(tempToken: string, code: string, secretKey: string = '') {
    const API_URL = `${this.BaseURL}Employee/verify-login-2fa`;
    const ReqBody = { TempToken: tempToken, Code: code, SecretKey: secretKey };
    return this.http.post<any>(API_URL, ReqBody, {
      headers: { Authorization: `Bearer ${tempToken}` }
    });
  }

  changePasswordTemp(tempToken: string, reqBody: any) {
    const API_URL = `${this.BaseURL}Employee/change-password`;
    return this.http.post<any>(API_URL, reqBody, {
      headers: { Authorization: `Bearer ${tempToken}` }
    });
  }

  getMenuData() {
    return this.menuData.asObservable();
  }

  isLoggedIn() {
    return this.loggedin.asObservable();
  }

  async getUser() {
    if (!this._user) {
      this.UserData = this.readStoredUserData();
      this._user = this.mapUser(this.UserData);
    }

    return { isOk: !!this._user, data: this._user };
  }

  async createAccount(formData: any) {
    try {
      const API_URL = `${this.BaseURL}Employee/insert`;
      // Map formData to what the backend expects, though formData should already match
      // If the form has 'password' instead of 'LoginPassword', map it:
      if (formData.password) {
        formData.LoginPassword = formData.password;
      }
      if (formData.email) {
        formData.EmailID = formData.email;
      }

      const response: any = await this.http.post(API_URL, formData).toPromise();
      if (response && response.flag == "1") {
        return { isOk: true };
      } else {
        return { isOk: false, message: response.message || 'Failed to create account' };
      }
    } catch (err: any) {
      return {
        isOk: false,
        message: err.message || 'Server error',
      };
    }
  }

  updatePasswordAnd2FA(reqData: any) {
    const API_URL = `${this.BaseURL}Employee/change-password`;
    return this.http.post<any>(API_URL, reqData);
  }

  async changePassword(_password: string, _recoveryCode: string): Promise<IResponse> {
    return {
      isOk: false,
      message: 'This password recovery link cannot be used. Please request a password reset.',
    };
  }

  logOut() {
    const API_URL = `${this.BaseURL}Employee/logout`;
    const token = this.readStoredUserData()?.Token;
    const ReqBody = { Token: token };
    return this.http.post(API_URL, ReqBody).pipe(
      finalize(() => this.clearSession()),
    );
  }

  private readStoredUserData(): any {
    try {
      return JSON.parse(localStorage.getItem('logData') || 'null');
    } catch {
      return null;
    }
  }

  private mapUser(data: any): IUser | null {
    if (!data || typeof data !== 'object') return null;

    const email = data.EmailID || data.emailID || data.email || '';
    const name =
      data.EmployeeName || data.employeeName || data.LoginName || this.loginName;
    if (!email && !name) return null;

    const avatarUrl =
      data.PhotoFile || sessionStorage.getItem('UserPhoto') || undefined;
    return { email, name, avatarUrl };
  }

  private getTokenExpiry(token: string): number | null {
    const parts = token.split('.');
    if (parts.length !== 3) return null;

    try {
      const payload = parts[1].replace(/-/g, '+').replace(/_/g, '/');
      const decoded = JSON.parse(atob(payload));
      return typeof decoded.exp === 'number' ? decoded.exp : null;
    } catch {
      // Opaque or non-standard tokens are validated by the API on request.
      return null;
    }
  }
}
