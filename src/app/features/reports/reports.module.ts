import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TimesheetSummaryModule } from './timesheet-summary/timesheet-summary/timesheet-summary.component';
import { AttendanceModule } from './attendance-summary/attendance/attendance.component';
import { REPORTS_ROUTES } from './routes';

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(REPORTS_ROUTES),
    TimesheetSummaryModule,
    AttendanceModule,
  ],
})
export class ReportsFeatureModule {}
