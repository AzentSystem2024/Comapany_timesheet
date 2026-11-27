import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { UserLogModule } from './user-log/user-log/user-log.component';
import { CalendarModule } from './calendar/calendar/calendar.component';
import { OPERATIONS_ROUTES } from './routes';
import { TimeSheetComponent } from './timesheets/time-sheet-list/time-sheet.component';
import { TimeSheetEditFormComponent } from './timesheets/time-sheet-edit-form/time-sheet-edit-form.component';
import { TimeSheetNewFormComponent } from './timesheets/time-sheet-new-form/time-sheet-new-form.component';
import { DxButtonModule, DxDataGridModule, DxDateBoxModule, DxDropDownButtonModule, DxLookupModule, DxNumberBoxModule, DxPopupModule, DxSelectBoxModule, DxTextBoxModule, DxValidationGroupModule, DxValidatorModule } from 'devextreme-angular';
import { FormPopupModule } from 'src/app/components';

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(OPERATIONS_ROUTES),
    UserLogModule,
    CalendarModule,
    DxValidationGroupModule,
    ReactiveFormsModule,
    DxDataGridModule,
    DxButtonModule,
    DxDateBoxModule,
    DxDropDownButtonModule,
    DxNumberBoxModule,
    DxPopupModule,
    DxSelectBoxModule,
    DxTextBoxModule,
    DxLookupModule,
    DxValidatorModule,
    FormPopupModule,
  ],
  declarations: [
    TimeSheetComponent,
    TimeSheetNewFormComponent,
    TimeSheetEditFormComponent,
  ],
})
export class OperationsFeatureModule {}
