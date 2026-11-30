import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReportsRoutingModule } from './reports-routing.module';
import {
  DxButtonModule,
  DxDataGridModule,
  DxDateBoxModule,
  DxPopupModule,
  DxSelectBoxModule,
} from 'devextreme-angular';
import { DxReportDesignerModule } from 'devexpress-reporting-angular';
import { AttendanceComponent } from './attendance/attendance.component';
import { TimesheetSummaryComponent } from './timesheet-summary/timesheet-summary.component';

@NgModule({
  declarations: [TimesheetSummaryComponent, AttendanceComponent],
  imports: [
    CommonModule,
    DxButtonModule,
    DxDataGridModule,
    DxDateBoxModule,
    DxPopupModule,
    DxSelectBoxModule,
    ReportsRoutingModule,
    DxReportDesignerModule,
  ],
  exports: [TimesheetSummaryComponent, AttendanceComponent],
})
export class ReportsModule {}
