import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot } from '@angular/router';
import { MenuPermissionRecord, PermissionAction, PermissionRequirement } from '../models';
import { SessionService } from '../session/session.service';

/** Evaluates the existing menu privilege payload without changing its semantics. */
@Injectable({ providedIn: 'root' })
export class AuthorizationService {
  constructor(private readonly session: SessionService) {}

  isAdminUser(): boolean { return this.session.isAdmin(); }

  get menuItems(): MenuPermissionRecord[] {
    try {
      const value = JSON.parse(localStorage.getItem('sidemenuItems') || '[]');
      return Array.isArray(value) ? value : [];
    } catch { return []; }
  }

  requirementFromRoute(route: ActivatedRouteSnapshot): PermissionRequirement | null {
    return (route.data['permission'] as PermissionRequirement | undefined) || null;
  }

  canActivateRoute(route: ActivatedRouteSnapshot): boolean {
    const requirement = this.requirementFromRoute(route);
    return !requirement || this.can(requirement.path, requirement.action || 'view');
  }

  can(path: string, action: PermissionAction = 'view'): boolean {
    if (this.session.isAdmin()) return true;

    const item = this.find(path);
    // The server does not currently provide CanView. Presence is the existing
    // menu visibility contract; missing storage is left compatible during refresh.
    if (action === 'view') return item ? item.CanView !== false && item.CanView !== 0 : this.allowCompatibilityPath(path);
    if (!item) return false;
    const key = action === 'add' ? 'CanAdd' : action === 'edit' ? 'CanEdit' : 'CanDelete';
    return item[key] === true || item[key] === 1;
  }

  find(path: string): MenuPermissionRecord | undefined {
    const canonical = this.canonicalPath(path);
    return this.menuItems.find((item) => this.canonicalPath(String(item.path || '')) === canonical);
  }

  visible(item: MenuPermissionRecord): boolean {
    if (this.session.isAdmin()) return true;
    const path = String(item.path || '');
    if (this.isRestrictedForNonAdmin(path, item)) return false;
    return item.CanView !== false && item.CanView !== 0;
  }

  canonicalPath(path: string): string {
    const value = path.replace(/^\/+/, '').split('?')[0];
    return ({
      speciality: 'projects',
      'clinician-profession': 'timesheet',
      'clinician-category': 'designation',
      'master/employees': 'employee-master',
      'master/projects': 'projects',
      'master/designations': 'designation',
      'system/users': 'user',
      'system/user-roles': 'user-levels-Master',
      'system/security-policy': 'security-policy',
      'system/configuration': 'configuration',
      'operations/timesheets': 'timesheet',
      'operations/user-log': 'user-log',
      'operations/calendar': 'calendar',
      'reports/timesheet-summary': 'timesheet-summary',
      'reports/attendance-summary': 'attendance',
      'reports/designer': 'report-designer',
      'reports/dashboard': 'report-dashboard',
      'reports/viewer': 'report-viewer',
    } as Record<string, string>)[value] || value;
  }

  private allowCompatibilityPath(path: string): boolean {
    // These entries are synthesized by the existing side-navigation component.
    return ['timesheet', 'user-log', 'calendar'].includes(this.canonicalPath(path));
  }

  private isRestrictedForNonAdmin(path: string, item: MenuPermissionRecord): boolean {
    const text = `${item.text || ''} ${item.MenuName || ''}`.toLowerCase();
    return ['security-policy', 'configuration', 'report-designer', 'report-dashboard', 'report-viewer', 'timesheet-summary', 'attendance'].includes(this.canonicalPath(path))
      || text.includes('system') || text.includes('report');
  }
}
