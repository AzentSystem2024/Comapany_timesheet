import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TimesheetSummaryComponent } from './timesheet-summary/timesheet-summary/timesheet-summary.component';
import { AttendanceComponent } from './attendance-summary/attendance/attendance.component';
import { LibraryModule } from 'src/app/components/library/library.module';
import { UtilsModule } from 'src/app/components/utils/utils.module';
import { REPORTS_ROUTES } from './routes';
import { DevExtremeModule, DxButtonModule, DxDataGridModule, DxDateBoxModule, DxPopupModule, DxSelectBoxModule } from 'devextreme-angular';

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(REPORTS_ROUTES),
    LibraryModule,
    UtilsModule,
    DevExtremeModule, DxButtonModule, DxDataGridModule, DxDateBoxModule, DxPopupModule, DxSelectBoxModule,
  ],
  declarations: [TimesheetSummaryComponent, AttendanceComponent],
})
export class ReportsFeatureModule {}
