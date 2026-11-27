import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { DxButtonModule, DxDataGridModule, DxDrawerModule, DxLoadIndicatorModule, DxPopupModule, DxScrollViewModule, DxToolbarModule, DxTreeViewModule } from 'devextreme-angular';
import { LibraryModule } from '../../components/library/library.module';
import { AuthLayoutComponent } from './auth-layout/auth-layout.component';
import { BreadcrumbComponent } from './breadcrumb/breadcrumb.component';
import { HeaderComponent } from './header/header.component';
import { MainLayoutComponent } from './main-layout/main-layout.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { SingleCardComponent } from '../../layouts/single-card/single-card.component';

@NgModule({
  declarations: [AuthLayoutComponent, BreadcrumbComponent, HeaderComponent, MainLayoutComponent, SidebarComponent, SingleCardComponent],
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule, LibraryModule, DxButtonModule, DxDataGridModule, DxDrawerModule, DxLoadIndicatorModule, DxPopupModule, DxScrollViewModule, DxToolbarModule, DxTreeViewModule],
  exports: [AuthLayoutComponent, BreadcrumbComponent, HeaderComponent, MainLayoutComponent, SidebarComponent, SingleCardComponent],
})
export class UiFoundationModule {}
