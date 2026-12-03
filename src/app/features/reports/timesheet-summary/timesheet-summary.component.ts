import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ReportService } from 'src/app/services/Report-data.service';
import notify from 'devextreme/ui/notify';

@Component({
  selector: 'app-timesheet-summary',
  templateUrl: './timesheet-summary.component.html',
  styleUrls: ['./timesheet-summary.component.scss'],
  providers: [ReportService]
})
export class TimesheetSummaryComponent implements OnInit {

  timesheetData: any[] = [];
  timesheetDetailsData: any[] = [];
  isDetailsPopupVisible: boolean = false;
  detailsPopupTitle: string = 'Timesheet Details';

  // Date filter controls
  years: number[] = [];
  months: any[] = [];

  selectedYear: number | null = null;
  selectedMonth: number | string | null = null;
  startDate: Date | null = null;
  endDate: Date | null = null;
  today: Date = new Date();
  isFilterRowVisible: boolean = false;
  isContentVisible: boolean = true;

  constructor(private reportService: ReportService, private router: Router) {
    const currentYear = new Date().getFullYear();
    for (let i = currentYear - 5; i <= currentYear + 5; i++) {
      this.years.push(i);
    }
    this.months = this.reportService.getMonths();

    this.selectedYear = currentYear;
    this.selectedMonth = ''; // 'All'
    this.startDate = new Date(currentYear, 0, 1);
    this.endDate = this.today;
  }

  ngOnInit() {
    const logData = JSON.parse(localStorage.getItem('logData') || '{}');
    const email = logData.emailID || logData.EmailID || logData.emailId || '';
    const empName = logData.employeeName || logData.EmployeeName || '';
    const isAdmin = logData.isAdmin === true || logData.isAdmin === 1;

    if (!isAdmin) {
      this.router.navigate(['/timesheet']);
      return;
    }

    this.fetchData();
  }

  onExporting(event: any): void {
    this.reportService.exportDataGrid(event, 'timesheet-summary');
  }

  onYearChanged(e: any) {
    this.selectedYear = e.value;
    this.updateDateRangeFromYearMonth();
  }

  onMonthChanged(e: any) {
    this.selectedMonth = e.value;
    this.updateDateRangeFromYearMonth();
  }

  updateDateRangeFromYearMonth() {
    if (this.selectedYear) {
      if (this.selectedMonth !== null && this.selectedMonth !== '') {
        const monthIndex = Number(this.selectedMonth);
        this.startDate = new Date(this.selectedYear, monthIndex, 1);

        let calculatedEnd = new Date(this.selectedYear, monthIndex + 1, 0); // last day of month
        this.endDate = calculatedEnd > this.today ? this.today : calculatedEnd;
      } else {
        this.startDate = new Date(this.selectedYear, 0, 1);
        let calculatedEnd = new Date(this.selectedYear, 11, 31);
        this.endDate = calculatedEnd > this.today ? this.today : calculatedEnd;
      }
    }
  }

  toggleFilterRow = () => {
    this.isFilterRowVisible = !this.isFilterRowVisible;
  }

  toggleContent() {
    this.isContentVisible = !this.isContentVisible;
  }

  refresh = () => {
    this.fetchData();
  }

  applyFilter() {
    this.isContentVisible = false; // Hide filter parameters on apply
    this.fetchData();
  }

  fetchData() {
    const startStr = this.startDate ? this.reportService.formatDate(this.startDate) : '';
    const endStr = this.endDate ? this.reportService.formatDate(this.endDate) : '';

    this.reportService.fetch_Timesheet_Summary_Data(startStr, endStr).subscribe({
      next: (res: any) => {
        this.timesheetData = this.reportRows(res) ?? [];
      },
      error: (err) => {
        console.error('Error fetching summary:', err);
        notify(err?.error?.detail || err?.error?.title || 'Failed to load report data', 'error', 3000);
      }
    });
  }

  calculateCustomSummary(options: any) {
    if (options.name === 'totalHoursSummary') {
      if (options.summaryProcess === 'start') options.totalValue = 0;
      if (options.summaryProcess === 'calculate') options.totalValue += Number(options.value) || 0;
      if (options.summaryProcess === 'finalize') options.totalValue = options.totalValue.toFixed(2);
    }
  }

  showDetailsPopup(e: any) {
    const rowData = e.row.data;
    const projectName = rowData.projectName;
    const employeeName = rowData.employeeName;
    const activityName = rowData.activityName;
    
    const startStr = this.startDate ? this.reportService.formatDate(this.startDate) : '';
    const endStr = this.endDate ? this.reportService.formatDate(this.endDate) : '';

    let title = `Details: ${projectName} - ${employeeName}`;
    if (startStr && endStr) {
      title += ` (${startStr} to ${endStr})`;
    } else if (startStr) {
      title += ` (From ${startStr})`;
    } else if (endStr) {
      title += ` (Until ${endStr})`;
    }
    this.detailsPopupTitle = title;

    this.reportService.fetch_Timesheet_Summary_Details_Data(projectName, employeeName, activityName, startStr, endStr).subscribe({
      next: (res: any) => {
        const rows = this.reportRows(res);
        if (rows) {
          this.timesheetDetailsData = rows;
          this.isDetailsPopupVisible = true;
        } else {
          this.timesheetDetailsData = [];
        }
      },
      error: (err) => {
        console.error('Error fetching details:', err);
        notify(err?.error?.detail || err?.error?.title || 'Failed to load report details', 'error', 3000);
      }
    });
  }

  private reportRows(response: any): any[] | null {
    if (response?.success !== true) return null;
    if (Array.isArray(response.data)) return response.data;
    const nested = response.data;
    return nested && nested.success !== false && Array.isArray(nested.data)
      ? nested.data : null;
  }
}
