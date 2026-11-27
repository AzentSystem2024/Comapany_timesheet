import { Component, EventEmitter, Input, NgModule, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DxButtonModule, DxPopupModule } from 'devextreme-angular';

@Component({ selector: 'app-ui-dialog', templateUrl: './ui-dialog.component.html', styleUrls: ['./ui-dialog.component.scss'] })
export class UiDialogComponent {
  @Input() visible = false;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Input() title = '';
  @Input() width: string | number = 'auto';
  @Input() height: string | number = 'auto';
  @Output() confirmed = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();
  close(): void { this.visibleChange.emit(false); this.cancelled.emit(); }
  confirm(): void { this.confirmed.emit(); }
}

@NgModule({ imports: [CommonModule, DxButtonModule, DxPopupModule], declarations: [UiDialogComponent], exports: [UiDialogComponent] })
export class UiDialogModule {}
