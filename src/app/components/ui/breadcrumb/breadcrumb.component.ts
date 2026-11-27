import { Component, Input, NgModule, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-breadcrumb',
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.scss'],
})
export class BreadcrumbComponent implements OnChanges {
  @Input() items: Array<{ label: string; url?: string }> = [];
  @Input() current = '';
  displayItems: Array<{ label: string; url?: string }> = [];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['items'] || changes['current']) {
      this.displayItems = this.items.length ? this.items : (this.current ? [{ label: this.current }] : []);
    }
  }
}

@NgModule({
  imports: [CommonModule, RouterModule],
  declarations: [BreadcrumbComponent],
  exports: [BreadcrumbComponent],
})
export class BreadcrumbModule {}
