import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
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
import { ReportDesignerComponent } from './report-designer/report-designer.component';

@NgModule({
  declarations: [TimesheetSummaryComponent, AttendanceComponent,ReportDesignerComponent],
  imports: [
    CommonModule,
    DxButtonModule,
    DxDataGridModule,
    DxDateBoxModule,
    DxPopupModule,
    DxSelectBoxModule,
    DxReportDesignerModule,
  ],
  exports: [TimesheetSummaryComponent, AttendanceComponent,ReportDesignerComponent],
})
export class ReportsModule {}
