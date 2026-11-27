import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { LibraryModule } from 'src/app/components/library/library.module';
import { UtilsModule } from 'src/app/components/utils/utils.module';
import { DxButtonModule, DxChartModule, DxDataGridModule, DxDateBoxModule, DxLoadPanelModule, DxPieChartModule, DxSelectBoxModule, DxTabPanelModule, DxToolbarModule } from 'devextreme-angular';
import { AnalyticsDashboardComponent } from './analytics-dashboard/analytics-dashboard.component';

@NgModule({
  imports: [
    CommonModule, ReactiveFormsModule, LibraryModule, UtilsModule,
    DxButtonModule, DxChartModule, DxDataGridModule, DxDateBoxModule, DxLoadPanelModule, DxPieChartModule, DxSelectBoxModule, DxTabPanelModule, DxToolbarModule,
    RouterModule.forChild([{ path: '', component: AnalyticsDashboardComponent }]),
  ],
  declarations: [AnalyticsDashboardComponent],
})
export class AnalyticsFeatureModule {}
