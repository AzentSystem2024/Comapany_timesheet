import { NgModule } from '@angular/core';
import { MainLayoutModule } from './main-layout/main-layout.component';
import { AuthLayoutModule } from './auth-layout/auth-layout.component';
import { HeaderModule } from './header/header.component';
import { SidebarModule } from './sidebar/sidebar.component';
import { MainContentModule } from './main-content/main-content.component';
import { BreadcrumbModule } from './breadcrumb/breadcrumb.component';
import { PageHeaderModule } from './page-header/page-header.component';
import { ToolbarModule } from './toolbar/toolbar.component';
import { ContentContainerModule } from './content-container/content-container.component';
import { UiStateModule } from './state/ui-state.component';
import { UiDialogModule } from './dialog/ui-dialog.component';
import { GridShellModule } from './grid/grid-shell.component';

@NgModule({
  imports: [MainLayoutModule, AuthLayoutModule, HeaderModule, SidebarModule, MainContentModule, BreadcrumbModule, PageHeaderModule, ToolbarModule, ContentContainerModule, UiStateModule, UiDialogModule, GridShellModule],
  exports: [MainLayoutModule, AuthLayoutModule, HeaderModule, SidebarModule, MainContentModule, BreadcrumbModule, PageHeaderModule, ToolbarModule, ContentContainerModule, UiStateModule, UiDialogModule, GridShellModule],
})
export class UiFoundationModule {}
