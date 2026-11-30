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
import { CardAuthModule } from '../components/library/card-auth/card-auth.component';
import { AppFooterModule } from '../components/library/app-footer/app-footer.component';
import { SideNavigationMenuModule } from '../components/library/side-navigation-menu/side-navigation-menu.component';
import { ThemeSwitcherModule } from '../components/library/theme-switcher/theme-switcher.component';
import { UserPanelModule } from '../components/library/user-panel/user-panel.component';
import { AppHeaderComponent } from './app-header/app-header.component';
import { SideNavOuterToolbarComponent } from './side-nav-outer-toolbar/side-nav-outer-toolbar.component';
import { SingleCardComponent } from './single-card/single-card.component';
import { UnauthenticatedContentComponent } from './unauthenticated-content/unauthenticated-content';

@NgModule({
  declarations: [
    AppHeaderComponent,
    SideNavOuterToolbarComponent,
    SingleCardComponent,
    UnauthenticatedContentComponent,
  ],
  imports: [
    CommonModule,
    RouterModule,
    CardAuthModule,
    AppFooterModule,
    SideNavigationMenuModule,
    ThemeSwitcherModule,
    UserPanelModule,
    DxButtonModule,
    DxDrawerModule,
    DxListModule,
    DxLoadIndicatorModule,
    DxScrollViewModule,
    DxSortableModule,
    DxTabPanelModule,
    DxTemplateModule,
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
