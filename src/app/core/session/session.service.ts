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
    return {
      authenticated: !!token,
      userId,
      token,
      isAdmin: logData.isAdmin === true || logData.isAdmin === 1,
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
