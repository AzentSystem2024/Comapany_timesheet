import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ApplyPipeModule } from 'src/app/pipes/apply.pipe';
import { DxButtonModule, DxDateBoxModule, DxFileUploaderModule, DxFormModule, DxPopupModule, DxScrollViewModule, DxTabsModule, DxTextBoxModule, DxToolbarModule, DxValidationGroupModule, DxValidatorModule } from 'devextreme-angular';
import { FormDateboxComponent } from './form-datebox/form-datebox.component';
import { FormPhotoComponent } from './form-photo/form-photo.component';
import { FormPhotoUploaderComponent } from './form-photo-uploader/form-photo-uploader.component';
import { FormPopupComponent } from './form-popup/form-popup.component';
import { FormTextboxComponent } from './form-textbox/form-textbox.component';
import { LeftSidePanelComponent } from './left-side-panel/left-side-panel.component';
import { RightSidePanelComponent } from './right-side-panel/right-side-panel.component';
import { ToolbarAnalyticsComponent } from './toolbar-analytics/toolbar-analytics.component';
import { ToolbarFormComponent } from './toolbar-form/toolbar-form.component';

@NgModule({
  declarations: [FormDateboxComponent, FormPhotoComponent, FormPhotoUploaderComponent, FormPopupComponent, FormTextboxComponent, LeftSidePanelComponent, RightSidePanelComponent, ToolbarAnalyticsComponent, ToolbarFormComponent],
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule, ApplyPipeModule, DxButtonModule, DxDateBoxModule, DxFileUploaderModule, DxFormModule, DxPopupModule, DxScrollViewModule, DxTabsModule, DxTextBoxModule, DxToolbarModule, DxValidationGroupModule, DxValidatorModule],
  exports: [FormDateboxComponent, FormPhotoComponent, FormPhotoUploaderComponent, FormPopupComponent, FormTextboxComponent, LeftSidePanelComponent, RightSidePanelComponent, ToolbarAnalyticsComponent, ToolbarFormComponent],
})
export class UtilsModule {}
