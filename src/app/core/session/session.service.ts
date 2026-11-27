import { Injectable } from '@angular/core';
import { SessionSnapshot } from '../models';

/**
 * Read-only adapter over the existing browser-storage session contract.
 * Login/logout remain owned by AuthService and existing components.
 */
@Injectable({ providedIn: 'root' })
export class SessionService {
  getToken(): string | null { return sessionStorage.getItem('AuthToken'); }

  getUserId(): string | null { return sessionStorage.getItem('UserID'); }

  getLoginName(): string { return sessionStorage.getItem('loginName') || ''; }

  setLoginName(value: string): void { sessionStorage.setItem('loginName', value); }

  getUserPhoto(): string | null { return sessionStorage.getItem('UserPhoto'); }

  readLogData(): Record<string, unknown> {
    try {
      const value = JSON.parse(localStorage.getItem('logData') || '{}');
      return value && typeof value === 'object' ? value as Record<string, unknown> : {};
    } catch {
      return {};
    }
  }

  readMenuItems<T = unknown>(): T[] {
    try {
      const value = JSON.parse(localStorage.getItem('sidemenuItems') || '[]');
      return Array.isArray(value) ? value as T[] : [];
    } catch {
      return [];
    }
  }

  storeAuthenticatedSession(data: Record<string, unknown>, menus: unknown[]): void {
    sessionStorage.setItem('loginName', String(data['LoginName'] || ''));
    sessionStorage.setItem('UserID', String(data['UserID'] || ''));
    sessionStorage.setItem('UserPhoto', String(data['PhotoFile'] || ''));
    sessionStorage.setItem('AuthToken', String(data['Token'] || ''));
    localStorage.setItem('logData', JSON.stringify(data));
    localStorage.setItem('Token', JSON.stringify(data['Token'] || ''));
    localStorage.setItem('sidemenuItems', JSON.stringify(menus || []));
  }

  snapshot(): SessionSnapshot {
    const token = this.getToken();
    const userId = this.getUserId();
    const logData = this.readLogData();
    const adminValue = logData['isAdmin'] ?? logData['IsAdmin'];
    const roleName = String(logData['UserRoleName'] || logData['userRoleName'] || '').toLowerCase();
    return {
      authenticated: !!token,
      userId,
      token,
      isAdmin:
        adminValue === true ||
        adminValue === 1 ||
        adminValue === 'true' ||
        adminValue === '1' ||
        roleName === 'administrator' ||
        roleName === 'admin',
      userRoleName: String(logData['UserRoleName'] || logData['userRoleName'] || '') || null,
    };
  }

  isAuthenticated(): boolean { return this.snapshot().authenticated; }
  isAdmin(): boolean { return this.snapshot().isAdmin; }

  clear(): void {
    localStorage.removeItem('sidemenuItems');
    localStorage.clear();
    sessionStorage.clear();
  }

}
