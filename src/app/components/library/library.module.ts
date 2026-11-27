import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { UtilsModule } from '../utils/utils.module';
import { ApplyPipeModule } from 'src/app/pipes/apply.pipe';
import {
  DxAccordionModule, DxButtonModule, DxCalendarModule, DxChartModule,
  DxCheckBoxModule, DxDataGridModule, DxDateBoxModule, DxDrawerModule,
  DxDropDownBoxModule, DxDropDownButtonModule, DxFileUploaderModule,
  DxFormModule, DxGanttModule, DxListModule, DxLoadIndicatorModule,
  DxLoadPanelModule, DxLookupModule, DxNumberBoxModule, DxPieChartModule,
  DxPopupModule, DxProgressBarModule, DxRadioGroupModule,
  DxScrollViewModule,
  DxSelectBoxModule, DxSortableModule, DxSwitchModule, DxTabPanelModule,
  DxTabsModule, DxTemplateModule, DxTextAreaModule, DxTextBoxModule,
  DxToastModule, DxToolbarModule, DxTooltipModule, DxTreeViewModule,
  DxValidationGroupModule, DxValidationSummaryModule, DxValidatorModule,
} from 'devextreme-angular';
import { AppFooterComponent } from './app-footer/app-footer.component';
import { AppHeaderComponent } from './app-header/app-header.component';
import { CardActivitiesComponent } from './card-activities/card-activities.component';
import { CardAnalyticsComponent } from './card-analytics/card-analytics.component';
import { CardAuthComponent } from './card-auth/card-auth.component';
import { CardMenuComponent } from './card-menu/card-menu.component';
import { CardMessagesComponent } from './card-messages/card-messages.component';
import { CardNotesComponent } from './card-notes/card-notes.component';
import { CardTasksComponent } from './card-tasks/card-tasks.component';
import { ChangePasswordFormComponent } from './change-password-form/change-password-form.component';
import { ChangeProfilePasswordFormComponent } from './change-profile-password-form/change-profile-password-form.component';
import { ContactFormComponent } from './contact-form/contact-form.component';
import { ContactPanelComponent } from './contact-panel/contact-panel.component';
import { CreateAccountFormComponent } from './create-account-form/create-account-form.component';
import { LoginFormComponent } from './login-form/login-form.component';
import { LoginOauthComponent } from './login-oauth/login-oauth.component';
import { PasswordTextBoxComponent } from './password-text-box/password-text-box.component';
import { PicturedItemSelectBoxComponent } from './pictured-item-select-box/pictured-item-select-box.component';
import { ResetPasswordFormComponent } from './reset-password-form/reset-password-form.component';
import { SchedulerTooltipComponent } from './scheduler-tooltip/scheduler-tooltip.component';
import { SideNavigationMenuComponent } from './side-navigation-menu/side-navigation-menu.component';
import { StatusIndicatorComponent } from './status-indicator/status-indicator.component';
import { TaskFormComponent } from './task-form/task-form.component';
import { TaskKanbanCardComponent } from './task-kanban-card/task-kanban-card.component';
import { TaskListGanttComponent } from './task-list-gantt/task-list-gantt.component';
import { TaskListGridComponent } from './task-list-grid/task-list-grid.component';
import { TaskListKanbanComponent } from './task-list-kanban/task-list-kanban.component';
import { ThemeSwitcherComponent } from './theme-switcher/theme-switcher.component';
import { TwoStepVerificationComponent } from './two-step-verification/two-step-verification.component';
import { UserAvatarComponent } from './user-avatar/user-avatar.component';
import { UserMenuSectionComponent } from './user-menu-section/user-menu-section.component';
import { UserPanelComponent } from './user-panel/user-panel.component';

@NgModule({
  declarations: [
    AppFooterComponent, AppHeaderComponent, CardActivitiesComponent,
    CardAnalyticsComponent, CardAuthComponent, CardMenuComponent,
    CardMessagesComponent, CardNotesComponent, CardTasksComponent,
    ChangePasswordFormComponent, ChangeProfilePasswordFormComponent,
    ContactFormComponent, ContactPanelComponent, CreateAccountFormComponent,
    LoginFormComponent, LoginOauthComponent, PasswordTextBoxComponent,
    PicturedItemSelectBoxComponent, ResetPasswordFormComponent,
    SchedulerTooltipComponent, SideNavigationMenuComponent, StatusIndicatorComponent,
    TaskFormComponent, TaskKanbanCardComponent, TaskListGanttComponent,
    TaskListGridComponent, TaskListKanbanComponent, ThemeSwitcherComponent,
    TwoStepVerificationComponent, UserAvatarComponent, UserMenuSectionComponent,
    UserPanelComponent,
  ],
  imports: [
    CommonModule, FormsModule, ReactiveFormsModule, RouterModule, UtilsModule, ApplyPipeModule,
    DxAccordionModule, DxButtonModule, DxCalendarModule, DxChartModule,
    DxCheckBoxModule, DxDataGridModule, DxDateBoxModule, DxDrawerModule,
    DxDropDownBoxModule, DxDropDownButtonModule, DxFileUploaderModule,
    DxFormModule, DxGanttModule, DxListModule, DxLoadIndicatorModule,
    DxLoadPanelModule, DxLookupModule, DxNumberBoxModule, DxPieChartModule,
    DxPopupModule, DxProgressBarModule, DxRadioGroupModule,
    DxScrollViewModule,
    DxSelectBoxModule, DxSortableModule, DxSwitchModule, DxTabPanelModule,
    DxTabsModule, DxTemplateModule, DxTextAreaModule, DxTextBoxModule,
    DxToastModule, DxToolbarModule, DxTooltipModule, DxTreeViewModule,
    DxValidationGroupModule, DxValidationSummaryModule, DxValidatorModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA],
  exports: [
    AppFooterComponent, AppHeaderComponent, CardActivitiesComponent,
    CardAnalyticsComponent, CardAuthComponent, CardMenuComponent,
    CardMessagesComponent, CardNotesComponent, CardTasksComponent,
    ChangePasswordFormComponent, ChangeProfilePasswordFormComponent,
    ContactFormComponent, ContactPanelComponent, CreateAccountFormComponent,
    LoginFormComponent, LoginOauthComponent, PasswordTextBoxComponent,
    PicturedItemSelectBoxComponent, ResetPasswordFormComponent,
    SchedulerTooltipComponent, SideNavigationMenuComponent, StatusIndicatorComponent,
    TaskFormComponent, TaskKanbanCardComponent, TaskListGanttComponent,
    TaskListGridComponent, TaskListKanbanComponent, ThemeSwitcherComponent,
    TwoStepVerificationComponent, UserAvatarComponent, UserMenuSectionComponent,
    UserPanelComponent,
  ],
})
export class LibraryModule {}
