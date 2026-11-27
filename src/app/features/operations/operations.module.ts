import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TimeSheetModule } from '../../pages/MASTER PAGES/time-sheet/time-sheet.component';
import { UserLogModule } from '../../pages/REPORT PAGES/user-log/user-log.component';
import { CalendarModule } from '../../pages/calendar/calendar.component';
import { OPERATIONS_ROUTES } from './routes';

@NgModule({
  imports: [CommonModule, RouterModule.forChild(OPERATIONS_ROUTES), TimeSheetModule, UserLogModule, CalendarModule],
})
export class OperationsFeatureModule {}
