import { of } from 'rxjs';
import { AttendanceComponent } from './attendance.component';

describe('AttendanceComponent response handling', () => {
  let component: AttendanceComponent;
  let service: any;
  const records = [{ employeeId: 13, employeeName: 'Akash', expectedWorkingDaysToDate: 23, daysWorkedOnWorkingDays: 21 }];

  beforeEach(() => {
    service = { getMonths: () => [], fetch_Monthly_Attendance_Data: jasmine.createSpy() };
    component = new AttendanceComponent(service, {} as any);
    component.selectedYear = 2026;
    component.selectedMonth = 10;
  });

  it('binds the nested attendance list and retains the selected month request', () => {
    service.fetch_Monthly_Attendance_Data.and.returnValue(of({ success: true, data: { data: records } }));
    component.fetchData();
    expect(service.fetch_Monthly_Attendance_Data).toHaveBeenCalledWith(2026, 11);
    expect(component.attendanceData).toEqual(records);
  });

  it('accepts the standard response and rejects a nested failure', () => {
    service.fetch_Monthly_Attendance_Data.and.returnValue(of({ success: true, data: records }));
    component.fetchData();
    expect(component.attendanceData).toEqual(records);
    service.fetch_Monthly_Attendance_Data.and.returnValue(of({ success: true, data: { success: false, data: records } }));
    component.fetchData();
    expect(component.attendanceData).toEqual([]);
  });
});
