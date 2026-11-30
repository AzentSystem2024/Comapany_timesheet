import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {
  DxButtonModule,
  DxDrawerModule,
  DxListModule,
  DxLoadIndicatorModule,
  DxSortableModule,
  DxTabPanelModule,
  DxTemplateModule,
  DxTooltipModule,
  DxToolbarModule,
} from 'devextreme-angular';
import { DxScrollViewModule } from 'devextreme-angular/ui/scroll-view';
import { DxTreeViewModule } from 'devextreme-angular/ui/tree-view';
import { SharedModule } from '../shared/shared.module';
import { AppHeaderComponent } from './app-header/app-header.component';
import { SideNavigationMenuComponent } from './side-navigation-menu/side-navigation-menu.component';
import { SideNavOuterToolbarComponent } from './side-nav-outer-toolbar/side-nav-outer-toolbar.component';
import { SingleCardComponent } from './single-card/single-card.component';
import { UnauthenticatedContentComponent } from './unauthenticated-content/unauthenticated-content';

@NgModule({
  declarations: [
    AppHeaderComponent,
    SideNavigationMenuComponent,
    SideNavOuterToolbarComponent,
    SingleCardComponent,
    UnauthenticatedContentComponent,
  ],
  imports: [
    CommonModule,
    RouterModule,
    SharedModule,
    DxButtonModule,
    DxDrawerModule,
    DxListModule,
    DxLoadIndicatorModule,
    DxScrollViewModule,
    DxSortableModule,
    DxTabPanelModule,
    DxTemplateModule,
    DxTreeViewModule,
    DxTooltipModule,
    DxToolbarModule,
  ],
  exports: [
    AppHeaderComponent,
    SideNavOuterToolbarComponent,
    SingleCardComponent,
    UnauthenticatedContentComponent,
  ],
})
export class LayoutsModule {}
