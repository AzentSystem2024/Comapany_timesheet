export interface LegacyRouteCompatibility {
  legacy: string;
  current: string;
  status: 'redirect' | 'alias';
}

export const LEGACY_ROUTE_COMPATIBILITY: LegacyRouteCompatibility[] = [
  { legacy: '/speciality', current: '/projects', status: 'redirect' },
  { legacy: '/clinician-profession', current: '/timesheet', status: 'redirect' },
  { legacy: '/clinician-category', current: '/designation', status: 'redirect' },
  { legacy: '/facility-page', current: '/employee-master', status: 'alias' },
  { legacy: '/timesheet', current: '/operations/timesheets', status: 'alias' },
  { legacy: '/user-log', current: '/operations/user-log', status: 'alias' },
  { legacy: '/calendar', current: '/operations/calendar', status: 'alias' },
  { legacy: '/timesheet-summary', current: '/reports/timesheet-summary', status: 'alias' },
  { legacy: '/attendance', current: '/reports/attendance-summary', status: 'alias' },
  { legacy: '/report-designer', current: '/reports/designer', status: 'alias' },
  { legacy: '/report-dashboard', current: '/reports/dashboard', status: 'alias' },
  { legacy: '/report-viewer/:reportName', current: '/reports/viewer/:reportName', status: 'alias' },
];
