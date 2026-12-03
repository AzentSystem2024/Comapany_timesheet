import { of } from 'rxjs';
import { TimesheetSummaryComponent } from './timesheet-summary.component';

describe('TimesheetSummaryComponent report responses', () => {
  let component: TimesheetSummaryComponent;
  let service: any;
  const rows = [{ projectName: 'COSTRX', employeeName: 'Anurag', totalHours: 56 }];

  beforeEach(() => {
    service = {
      getMonths: () => [],
      formatDate: () => '2026-01-01',
      fetch_Timesheet_Summary_Data: jasmine.createSpy(),
      fetch_Timesheet_Summary_Details_Data: jasmine.createSpy(),
    };
    component = new TimesheetSummaryComponent(service, {} as any);
  });

  it('displays summary rows from a nested response without an inner success field', () => {
    service.fetch_Timesheet_Summary_Data.and.returnValue(of({ success: true, data: { data: rows } }));
    component.fetchData();
    expect(component.timesheetData).toEqual(rows);
  });

  it('accepts a standard single-envelope response', () => {
    service.fetch_Timesheet_Summary_Data.and.returnValue(of({ success: true, data: rows }));
    component.fetchData();
    expect(component.timesheetData).toEqual(rows);
  });

  it('does not display an explicitly failed nested response', () => {
    service.fetch_Timesheet_Summary_Data.and.returnValue(of({ success: true, data: { success: false, data: rows } }));
    component.fetchData();
    expect(component.timesheetData).toEqual([]);
  });

  it('displays nested detail rows', () => {
    const details = [{ date: '2026-01-01', activity: 'Work', totalHours: 8 }];
    service.fetch_Timesheet_Summary_Details_Data.and.returnValue(of({ success: true, data: { data: details } }));
    component.showDetailsPopup({ row: { data: rows[0] } });
    expect(component.timesheetDetailsData).toEqual(details);
    expect(component.isDetailsPopupVisible).toBeTrue();
  });
});
