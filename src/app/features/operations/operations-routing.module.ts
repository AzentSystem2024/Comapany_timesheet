import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuardService } from '../../core/auth/auth.guard';
import { CalendarComponent } from './calendar/calendar.component';
import { TimeSheetComponent } from './timesheet/time-sheet-list/time-sheet.component';
import { UserLogComponent } from './user-log/user-log.component';

const routes: Routes = [
  { path: 'timesheet', component: TimeSheetComponent, canActivate: [AuthGuardService] },
  { path: 'user-log', component: UserLogComponent, canActivate: [AuthGuardService] },
  { path: 'calendar', component: CalendarComponent, canActivate: [AuthGuardService] },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OperationsRoutingModule {}
