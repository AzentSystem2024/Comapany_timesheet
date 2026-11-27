import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AnalyticsDashboardModule, AnalyticsDashboardComponent } from '../../../pages/HOME/analytics-dashboard/analytics-dashboard.component';

@NgModule({
  imports: [
    CommonModule,
    AnalyticsDashboardModule,
    RouterModule.forChild([{ path: '', component: AnalyticsDashboardComponent }]),
  ],
})
export class AnalyticsFeatureModule {}
