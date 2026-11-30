import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgModule } from '@angular/core';
import { OperationsRoutingModule } from './operations-routing.module';
import {
  DxButtonModule,
  DxDataGridModule,
  DxDateBoxModule,
  DxDropDownButtonModule,
  DxLookupModule,
  DxNumberBoxModule,
  DxPopupModule,
  DxSelectBoxModule,
  DxTextBoxModule,
  DxValidationGroupModule,
  DxValidatorModule,
} from 'devextreme-angular';
import { SharedModule } from '../../shared/shared.module';
import { CalendarComponent } from './calendar/calendar.component';
import { TimeSheetEditFormComponent } from './timesheet/time-sheet-edit-form/time-sheet-edit-form.component';
import { TimeSheetNewFormComponent } from './timesheet/time-sheet-new-form/time-sheet-new-form.component';
import { TimeSheetComponent } from './timesheet/time-sheet-list/time-sheet.component';
import { UserLogComponent } from './user-log/user-log.component';

@NgModule({
  declarations: [
    TimeSheetComponent,
    TimeSheetNewFormComponent,
    TimeSheetEditFormComponent,
    UserLogComponent,
    CalendarComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    DxButtonModule,
    DxDataGridModule,
    DxDateBoxModule,
    DxDropDownButtonModule,
    DxLookupModule,
    DxNumberBoxModule,
    DxPopupModule,
    DxSelectBoxModule,
    DxTextBoxModule,
    DxValidationGroupModule,
    DxValidatorModule,
    OperationsRoutingModule,
    SharedModule,
  ],
  exports: [TimeSheetComponent, UserLogComponent, CalendarComponent],
})
export class OperationsModule {}
