import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { DxButtonModule, DxDataGridModule, DxDrawerModule, DxLoadIndicatorModule, DxPopupModule, DxScrollViewModule, DxToolbarModule, DxTreeViewModule } from 'devextreme-angular';
import { LibraryModule } from '../library/library.module';
import { AuthLayoutComponent } from './auth-layout/auth-layout.component';
import { BreadcrumbComponent } from './breadcrumb/breadcrumb.component';
import { ContentContainerComponent } from './content-container/content-container.component';
import { UiDialogComponent } from './dialog/ui-dialog.component';
import { GridShellComponent } from './grid/grid-shell.component';
import { HeaderComponent } from './header/header.component';
import { MainContentComponent } from './main-content/main-content.component';
import { MainLayoutComponent } from './main-layout/main-layout.component';
import { PageHeaderComponent } from './page-header/page-header.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { UiStateComponent } from './state/ui-state.component';
import { ActionToolbarComponent } from './toolbar/toolbar.component';
import { SingleCardComponent } from '../../layouts/single-card/single-card.component';

@NgModule({
  declarations: [AuthLayoutComponent, BreadcrumbComponent, ContentContainerComponent, UiDialogComponent, GridShellComponent, HeaderComponent, MainContentComponent, MainLayoutComponent, PageHeaderComponent, SidebarComponent, UiStateComponent, ActionToolbarComponent, SingleCardComponent],
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule, LibraryModule, DxButtonModule, DxDataGridModule, DxDrawerModule, DxLoadIndicatorModule, DxPopupModule, DxScrollViewModule, DxToolbarModule, DxTreeViewModule],
  exports: [AuthLayoutComponent, BreadcrumbComponent, ContentContainerComponent, UiDialogComponent, GridShellComponent, HeaderComponent, MainContentComponent, MainLayoutComponent, PageHeaderComponent, SidebarComponent, UiStateComponent, ActionToolbarComponent, SingleCardComponent],
})
export class UiFoundationModule {}
