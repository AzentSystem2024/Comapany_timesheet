import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { UserLogComponent } from './user-log/user-log/user-log.component';
import { CalendarComponent } from './calendar/calendar/calendar.component';
import { OPERATIONS_ROUTES } from './routes';
import { TimeSheetComponent } from './timesheets/time-sheet-list/time-sheet.component';
import { TimeSheetEditFormComponent } from './timesheets/time-sheet-edit-form/time-sheet-edit-form.component';
import { TimeSheetNewFormComponent } from './timesheets/time-sheet-new-form/time-sheet-new-form.component';
import { DevExtremeModule, DxButtonModule, DxDataGridModule, DxDateBoxModule, DxDropDownButtonModule, DxLookupModule, DxNumberBoxModule, DxPopupModule, DxSelectBoxModule, DxTextBoxModule, DxValidationGroupModule, DxValidatorModule } from 'devextreme-angular';
import { UtilsModule } from 'src/app/components/utils/utils.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    RouterModule.forChild(OPERATIONS_ROUTES),
    DevExtremeModule, DxValidationGroupModule,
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
    UtilsModule,
  ],
  declarations: [
    UserLogComponent,
    CalendarComponent,
    TimeSheetComponent,
    TimeSheetNewFormComponent,
    TimeSheetEditFormComponent,
  ],
})
export class OperationsFeatureModule {}
