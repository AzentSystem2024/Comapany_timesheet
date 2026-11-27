import { PermissionRequirement } from './permission.model';

export interface NavigationItem {
  id: string | number;
  text: string;
  path?: string;
  icon?: string;
  GroupID?: string | number;
  items?: NavigationItem[];
  permission?: PermissionRequirement;
}
