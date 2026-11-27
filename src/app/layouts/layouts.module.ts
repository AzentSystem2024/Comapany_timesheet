import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { DxButtonModule, DxDrawerModule, DxLoadIndicatorModule, DxListModule, DxScrollViewModule, DxSortableModule, DxTabPanelModule, DxTemplateModule } from 'devextreme-angular';
import { LibraryModule } from '../components/library/library.module';
import { UiFoundationModule } from '../components/ui/ui-foundation.module';
import { SideNavOuterToolbarComponent } from './side-nav-outer-toolbar/side-nav-outer-toolbar.component';
import { SingleCardComponent } from './single-card/single-card.component';
import { UnauthenticatedContentComponent } from './unauthenticated-content/unauthenticated-content';

@NgModule({
  declarations: [SideNavOuterToolbarComponent, UnauthenticatedContentComponent],
  imports: [CommonModule, RouterModule, LibraryModule, UiFoundationModule, DxButtonModule, DxDrawerModule, DxLoadIndicatorModule, DxListModule, DxScrollViewModule, DxSortableModule, DxTabPanelModule, DxTemplateModule],
  exports: [SideNavOuterToolbarComponent, SingleCardComponent, UnauthenticatedContentComponent],
})
export class LayoutsModule {}
