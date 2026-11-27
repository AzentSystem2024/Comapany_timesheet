export type PermissionAction = 'view' | 'add' | 'edit' | 'delete';

export interface MenuPermissionRecord {
  id?: string | number;
  path?: string;
  text?: string;
  MenuName?: string;
  GroupID?: string | number;
  CanView?: boolean | number;
  CanAdd?: boolean | number;
  CanEdit?: boolean | number;
  CanDelete?: boolean | number;
  [key: string]: unknown;
}

export interface PermissionRequirement {
  path: string;
  action?: PermissionAction;
}

export interface SessionSnapshot {
  authenticated: boolean;
  userId: string | null;
  token: string | null;
  isAdmin: boolean;
  userRoleName: string | null;
}
