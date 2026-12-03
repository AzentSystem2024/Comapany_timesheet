import { of } from 'rxjs';
import { UserLogComponent } from './user-log.component';

describe('UserLogComponent response handling', () => {
  let component: UserLogComponent;
  let http: { get: jasmine.Spy };
  const records = [
    { employeeId: 10, employeeName: 'Vismaya', MinTime: '--:--' },
    { employeeId: 9, employeeName: 'Anurag', MinTime: '--:--' },
  ];

  beforeEach(() => {
    http = { get: jasmine.createSpy('get') };
    spyOn(localStorage, 'getItem').and.returnValue('{}');
    component = new UserLogComponent(http as any, { apiBaseUrl: '/api/' } as any, {} as any, {} as any);
    component.selectedDate = new Date(2026, 0, 1);
  });

  it('displays a nested response for administrators', () => {
    component.isAdmin = true;
    http.get.and.returnValue(of({ success: true, data: { success: true, data: records } }));
    component.fetchUserLogs();
    expect(component.userLogData).toEqual(records);
  });

  it('filters a standard response for non-administrators', () => {
    (localStorage.getItem as jasmine.Spy).and.returnValue(JSON.stringify({ id: 10 }));
    http.get.and.returnValue(of({ success: true, data: records }));
    component.fetchUserLogs();
    expect(component.userLogData).toEqual([records[0]]);
  });

  it('does not display a nested failed response', () => {
    component.isAdmin = true;
    http.get.and.returnValue(of({ success: true, data: { success: false, data: records } }));
    component.fetchUserLogs();
    expect(component.userLogData).toEqual([]);
  });

  it('handles nested device logs in the details popup', () => {
    http.get.and.returnValue(of({ success: true, data: { success: true, data: [{ time: '09:00' }] } }));
    component.viewDetailedLog({ row: { data: records[0] } });
    expect(component.selectedEmployeeLogs).toEqual([{ loginTime: '09:00' }]);
    expect(component.isPopupVisible).toBeTrue();
  });
});
