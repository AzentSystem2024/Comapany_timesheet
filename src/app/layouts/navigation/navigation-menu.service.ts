import { Injectable } from '@angular/core';

export interface NavigationMenuItem {
  id: string | number;
  text: string;
  path?: string;
  GroupID?: string | number;
  icon?: string;
  MenuName?: string;
  items?: NavigationMenuItem[];
  [key: string]: unknown;
}

@Injectable({ providedIn: 'root' })
export class NavigationMenuService {
  isAdmin(storedUser: string | null): boolean {
    const user = this.parseObject(storedUser);
    return user.isAdmin === true || user.isAdmin === 1;
  }

  buildNavigation(
    storedMenu: string | null,
    storedUser: string | null,
  ): NavigationMenuItem[] {
    const isAdmin = this.isAdmin(storedUser);
    const menu = this.parseMenu(storedMenu).map((item) => ({ ...item }));

    menu.forEach((item) => {
      if (item.text.trim().toLowerCase() === 'master' && !item.icon) {
        item.icon = 'folder';
      }
      if (item.path === 'speciality') {
        item.path = 'projects';
        item.text = 'Projects';
      } else if (item.path === 'clinician-profession') {
        item.path = 'timesheet';
        item.text = 'Timesheet';
      } else if (item.path === 'clinician-category') {
        item.path = 'designation';
        item.text = 'Designation';
      }

      if (this.isReportMenu(item)) {
        item.path = undefined;
        item.icon = 'doc';
      }
    });

    const reportMenu = menu.find((item) => this.isReportMenu(item));
    if (reportMenu) {
      menu.push(
        {
          id: 'timesheet-summary-menu',
          text: 'Timesheet-Summary',
          path: 'timesheet-summary',
          GroupID: reportMenu.id,
        },
        {
          id: 'attendance-menu',
          text: 'Attendance',
          path: 'attendance',
          GroupID: reportMenu.id,
        },
      );
    }

    let systemMenu = menu.find(
      (item) => item.text === 'System' || item.MenuName?.includes('System'),
    );
    if (!systemMenu) {
      systemMenu = {
        id: 'system-menu',
        text: 'System',
        GroupID: '0',
        icon: 'toolbox',
      };
      menu.push(systemMenu);
    } else {
      systemMenu.path = undefined;
      systemMenu.icon = 'toolbox';
    }

    if (!menu.some((item) => item.path === 'security-policy')) {
      menu.push({
        id: 'security-policy-menu',
        text: 'Security Policy',
        path: 'security-policy',
        GroupID: systemMenu.id,
      });
    }
    if (!menu.some((item) => item.path === 'configuration')) {
      menu.push({
        id: 'configuration-menu',
        text: 'Configuration',
        path: 'configuration',
        GroupID: systemMenu.id,
      });
    }

    let operationsMenu = menu.find(
      (item) =>
        ['DATAS', 'Datas', 'Operations'].includes(item.text) ||
        item.id === 'datas-menu',
    );
    if (!operationsMenu) {
      operationsMenu = {
        id: 'datas-menu',
        text: 'Operations',
        GroupID: '0',
        icon: 'folder',
      };
      menu.push(operationsMenu);
    } else {
      operationsMenu.text = 'Operations';
    }

    if (reportMenu) {
      reportMenu.GroupID = '0';
      const reportIndex = menu.indexOf(reportMenu);
      if (reportIndex >= 0) menu.splice(reportIndex, 1);
      menu.push(reportMenu);
    }

    const operationalItems: NavigationMenuItem[] = [
      this.ensureChild(menu, ['timesheet'], ['Timesheet'], {
        id: 'timesheet-menu',
        text: 'Timesheet',
        path: 'timesheet',
      }, operationsMenu.id),
      this.ensureChild(menu, ['user-log'], ['USER LOG'], {
        id: 'user-log-menu',
        text: 'User Log',
        path: 'user-log',
      }, operationsMenu.id),
      this.ensureChild(menu, ['calendar'], ['CALENDAR'], {
        id: 'calendar-menu',
        text: 'Calendar',
        path: 'calendar',
      }, operationsMenu.id),
    ];

    operationalItems[0].text = 'Timesheet';
    delete operationalItems[0].icon;
    operationalItems[1].GroupID = operationsMenu.id;
    operationalItems[2].text = 'Calendar';
    operationalItems.forEach((item) => {
      item.GroupID = operationsMenu.id;
      const index = menu.indexOf(item);
      if (index >= 0) menu.splice(index, 1);
      menu.push(item);
    });

    return isAdmin
      ? menu
      : menu.filter(
          (item) =>
            !(
              item.text === 'Reports' ||
              item.text === 'Sidebar Reports' ||
              item.MenuName?.includes('Report') ||
              item.path === 'timesheet-summary' ||
              item.text === 'System' ||
              item.MenuName?.includes('System') ||
              item.path === 'security-policy' ||
              item.path === 'configuration' ||
              item.GroupID === systemMenu.id
            ),
        );
  }

  toTree(items: NavigationMenuItem[]): NavigationMenuItem[] {
    const lookup = new Map<string, NavigationMenuItem>();
    const roots: NavigationMenuItem[] = [];

    items.forEach((item) =>
      lookup.set(String(item.id), { ...item, items: [] }),
    );
    items.forEach((item) => {
      const node = lookup.get(String(item.id));
      if (!node) return;

      const parentId = item.GroupID;
      if (parentId === undefined || parentId === null || String(parentId) === '0') {
        roots.push(node);
      } else {
        lookup.get(String(parentId))?.items?.push(node);
      }
    });

    return roots;
  }

  private ensureChild(
    menu: NavigationMenuItem[],
    paths: string[],
    labels: string[],
    fallback: NavigationMenuItem,
    parentId: string | number,
  ): NavigationMenuItem {
    const item = menu.find(
      (entry) =>
        (entry.path && paths.includes(entry.path)) ||
        labels.includes(entry.text.toUpperCase()),
    );
    if (item) return item;

    const created = { ...fallback, GroupID: parentId };
    menu.push(created);
    return created;
  }

  private parseMenu(raw: string | null): NavigationMenuItem[] {
    if (!raw) return [];
    try {
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(
        (item): item is NavigationMenuItem =>
          !!item &&
          typeof item === 'object' &&
          ('id' in item) &&
          typeof (item as { text?: unknown }).text === 'string',
      );
    } catch {
      return [];
    }
  }

  private parseObject(raw: string | null): Record<string, unknown> {
    if (!raw) return {};
    try {
      const parsed: unknown = JSON.parse(raw);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
        ? (parsed as Record<string, unknown>)
        : {};
    } catch {
      return {};
    }
  }

  private isReportMenu(item: NavigationMenuItem): boolean {
    return (
      item.text === 'Reports' ||
      item.text === 'Sidebar Reports' ||
      (typeof item.MenuName === 'string' && item.MenuName.includes('Report'))
    );
  }
}
