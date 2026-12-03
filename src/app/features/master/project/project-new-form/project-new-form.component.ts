import { Component } from '@angular/core';

import { MasterReportService } from 'src/app/features/master/master-report.service';

@Component({
  selector: 'app-project-new-form',
  templateUrl: './project-new-form.component.html',
  styleUrls: ['./project-new-form.component.scss'],
})
export class ProjectNewFormComponent {
  isAdmin: boolean = false;
  currentUserId: number | null = null;
  employeeDataSource: any[] = [];
  statusList = [{ id: 0, text: 'Active' }, { id: 1, text: 'Inactive' }];

  constructor(private service: MasterReportService) {
    const logData = JSON.parse(localStorage.getItem('logData') || '{}');
    this.isAdmin = logData.UserRoleName === 'Administrator';
    this.currentUserId = logData.UserID ? parseInt(logData.UserID, 10) : null;

    if (this.isAdmin) {
      this.service.get_Employee_List().subscribe({
        next: (res: any) => {
          if (res && res.data) {
            this.employeeDataSource = res.data;
          } else if (Array.isArray(res)) {
            this.employeeDataSource = res;
          }
        }
      });
    }
  }
  private defaultProjectData = {
    code: '',
    name: '',
    isInactive: 0,
    employeeId: null,
  };

  newProjectData: any = { ...this.defaultProjectData };

  getNewProjectData = () => {
    const data = { ...this.newProjectData };
    data.isInactive = data.isInactive ? 1 : 0;
    if (!this.isAdmin && this.currentUserId) {
      data.employeeId = this.currentUserId;
    }
    return data;
  };

  clearData() {
    this.newProjectData = { ...this.defaultProjectData };
  }
}
