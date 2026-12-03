import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { ValidationCallbackData } from 'devextreme-angular/common';
import notify from 'devextreme/ui/notify';
import { AuthService, IResponse } from 'src/app/core/auth/auth.service';
import { MasterReportService } from 'src/app/features/master/master-report.service';

@Component({
  selector: 'app-create-account-form',
  templateUrl: './create-account-form.component.html',
  styleUrls: ['./create-account-form.component.scss'],
})
export class CreateAccountFormComponent implements OnInit {
  @Input() redirectLink = '/auth/login';
  @Input() buttonLink = '/auth/login';
  loading = false;

  defaultAuthData: IResponse;

  formData: any = {};
  designationOptions: any[] = [];

  constructor(
    private authService: AuthService, 
    private router: Router,
    private masterReportService: MasterReportService
  ) { }

  async onSubmit(e: Event) {
    e.preventDefault();
    this.loading = true;
    const result = await this.authService.createAccount(this.formData);
    this.loading = false;

    if (result.isOk) {
      this.router.navigate([this.buttonLink]);
    } else {
      notify(result.message, 'error', 2000);
    }
  }

  confirmPassword = (e: ValidationCallbackData) => e.value === this.formData.password;

  async ngOnInit(): Promise<void> {
    this.defaultAuthData = await this.authService.getUser();
    this.masterReportService.get_Designation_List().subscribe({
      next: (res: any) => {
        if (res.success && res.data) {
          this.designationOptions = res.data.map((item: any) => ({ ID: item.id, Designation: item.name }));
        }
      },
      error: (err: any) => console.error("Failed to load designations", err)
    });
  }
}
