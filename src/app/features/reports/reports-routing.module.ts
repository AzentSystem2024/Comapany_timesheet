import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuardService } from '../../core/auth/auth.guard';
import { AttendanceComponent } from './attendance/attendance.component';
import { TimesheetSummaryComponent } from './timesheet-summary/timesheet-summary.component';

const routes: Routes = [
  { path: 'timesheet-summary', component: TimesheetSummaryComponent, canActivate: [AuthGuardService] },
  { path: 'attendance', component: AttendanceComponent, canActivate: [AuthGuardService] },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ReportsRoutingModule {}
