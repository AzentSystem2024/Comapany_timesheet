import { Component, Input } from '@angular/core';
import { DxLoadIndicatorModule } from 'devextreme-angular/ui/load-indicator';
import { SharedServiceService } from 'src/app/services/shared-service.service';
@Component({
  selector: 'app-single-card',
  templateUrl: './single-card.component.html',
  styleUrls: ['./single-card.component.scss'] })
export class SingleCardComponent {
  @Input()
  title!: string;

  @Input()
  description!: string;

  loadImgComponent: boolean = false;

  constructor(private sharedService: SharedServiceService) {
    this.sharedService.loadComponent$.subscribe((load) => {
      this.loadImgComponent = load;
    });
  }
}
