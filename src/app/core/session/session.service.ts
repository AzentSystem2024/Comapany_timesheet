import { Injectable } from '@angular/core';
import { SessionSnapshot } from '../models';

/**
 * Read-only adapter over the existing browser-storage session contract.
 * Login/logout remain owned by AuthService and existing components.
 */
@Injectable({ providedIn: 'root' })
export class SessionService {
  snapshot(): SessionSnapshot {
    const token = sessionStorage.getItem('AuthToken');
    const userId = sessionStorage.getItem('UserID');
    const logData = this.readLogData();
    const adminValue = logData.isAdmin ?? logData.IsAdmin;
    const roleName = String(logData.UserRoleName || logData.userRoleName || '').toLowerCase();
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
      userRoleName: logData.UserRoleName || logData.userRoleName || null,
    };
  }

  isAuthenticated(): boolean { return this.snapshot().authenticated; }
  isAdmin(): boolean { return this.snapshot().isAdmin; }

  clear(): void {
    localStorage.removeItem('sidemenuItems');
    localStorage.clear();
    sessionStorage.clear();
  }

  private readLogData(): Record<string, any> {
    try { return JSON.parse(localStorage.getItem('logData') || '{}'); }
    catch { return {}; }
  }
}
