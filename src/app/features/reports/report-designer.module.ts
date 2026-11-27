import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DxReportDesignerModule } from 'devexpress-reporting-angular';
import { ReportDesignerComponent } from '../../report-designer/report-designer.component';

@NgModule({
  imports: [CommonModule, DxReportDesignerModule, RouterModule.forChild([{ path: '', component: ReportDesignerComponent }])],
  declarations: [ReportDesignerComponent],
  exports: [ReportDesignerComponent],
})
export class ReportDesignerFeatureModule {}
