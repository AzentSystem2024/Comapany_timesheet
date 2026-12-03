import { Component } from '@angular/core';

@Component({
  selector: 'app-designation-new-form',
  templateUrl: './designation-new-form.component.html',
  styleUrls: ['./designation-new-form.component.scss'],
})
export class DesignationNewFormComponent {
  private defaultDesignationData = {
    name: '',
  };

  newDesignationData: any = { ...this.defaultDesignationData };

  getNewDesignationData = () => ({ ...this.newDesignationData });

  clearData() {
    this.newDesignationData = { ...this.defaultDesignationData };
  }
}
