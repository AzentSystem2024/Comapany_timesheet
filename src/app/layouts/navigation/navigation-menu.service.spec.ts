import { NavigationMenuService } from './navigation-menu.service';

describe('NavigationMenuService icons', () => {
  const service = new NavigationMenuService();

  it('adds a Master icon and leaves the generated Timesheet item without an icon', () => {
    const menu = service.buildNavigation(JSON.stringify([
      { id: 'master', text: 'Master', GroupID: '0' },
    ]), JSON.stringify({ isAdmin: true }));
    expect(menu.find((item) => item.id === 'master')?.icon).toBe('folder');
    expect(menu.find((item) => item.path === 'timesheet')?.icon).toBeUndefined();
  });

  it('preserves an existing Master icon and removes a stored Timesheet icon', () => {
    const menu = service.buildNavigation(JSON.stringify([
      { id: 'master', text: 'Master', GroupID: '0', icon: 'custom-icon' },
      { id: 'timesheet', text: 'Timesheet', path: 'timesheet', GroupID: '0', icon: 'clock' },
    ]), JSON.stringify({ isAdmin: true }));
    expect(menu.find((item) => item.id === 'master')?.icon).toBe('custom-icon');
    expect(menu.find((item) => item.path === 'timesheet')?.icon).toBeUndefined();
  });
});
