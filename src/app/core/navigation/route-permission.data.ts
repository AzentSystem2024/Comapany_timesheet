import { PermissionRequirement } from '../models';

export const routePermission = (path: string): { permission: PermissionRequirement } => ({
  permission: { path, action: 'view' },
});
