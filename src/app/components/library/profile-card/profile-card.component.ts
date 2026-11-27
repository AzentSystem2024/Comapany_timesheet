// import { Component, EventEmitter, Input, Output, ViewChild} from '@angular/core';, // import {, DxFormComponent, // } from 'devextreme-angular'; } from 'src/app/components/utils/form-textbox/form-textbox.component';
//
//
// import { ScreenService } from 'src/app/services'; } from 'src/app/components/library/status-select-box/status-select-box.component';
// import { getSizeQualifier } from 'src/app/services/screen.service';

// type CardData = Record<string, any>;

// @Component({
//   selector: 'profile-card',
//   templateUrl: './profile-card.component.html',
//   styleUrls: ['profile-card.component.scss'],
// })
// export class ProfileCardComponent {
//   @ViewChild('form', { static: true }) form: DxFormComponent;

//   @Input() items: Record<string, any>[] = [];

//   @Input() colCount: number = 2;

//   @Input() title: string = '';

//   @Output() dataChanged = new EventEmitter<any>();

//   @Input() cardData: CardData;

//   getSizeQualifier = getSizeQualifier;

//   assign = Object.assign;

//   constructor(public screen: ScreenService) {}

//   onFieldChange(fieldName?, value?) {
//     const {isValid} = this.form.instance.validate();

//     if (!isValid) {
//       return;
//     }

//     if (fieldName) {
//       this.cardData[fieldName] = value;
//     }

//     this.dataChanged.emit(this.cardData);
//   }

//   getFieldValue(cardData, fieldName) {
//     return cardData[fieldName];
//   }
// }

