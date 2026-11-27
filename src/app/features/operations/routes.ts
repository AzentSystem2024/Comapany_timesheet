import { Routes } from '@angular/router';
import { routePermission } from '../../core/navigation/route-permission.data';
import { TimeSheetComponent } from '../../pages/MASTER PAGES/time-sheet/time-sheet.component';
import { UserLogComponent } from '../../pages/REPORT PAGES/user-log/user-log.component';
import { CalendarComponent } from '../../pages/calendar/calendar.component';

export const OPERATIONS_ROUTES: Routes = [
  { path: 'timesheets', component: TimeSheetComponent, data: routePermission('timesheet') },
  { path: 'user-log', component: UserLogComponent, data: routePermission('user-log') },
  { path: 'calendar', component: CalendarComponent, data: routePermission('calendar') },
];
