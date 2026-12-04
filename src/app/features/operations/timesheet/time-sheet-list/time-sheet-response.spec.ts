import { of } from 'rxjs';
import { TimeSheetComponent } from './time-sheet.component';

describe('TimeSheetComponent entry response', () => {
  it('maps the first camel-case entry from a standard collection response', () => {
    const service = { get_TimesheetEntry_By_TimesheetId: jasmine.createSpy().and.returnValue(of({
      success: true, data: [{ projectId: 3, activityId: 4, remarks: 'Work', minutes: 90 }],
      metadata: { count: 1 },
    })) };
    const cdr = { detectChanges: jasmine.createSpy() };
    const component = new TimeSheetComponent(service as any, {} as any, cdr as any, {} as any,
      { getMenuPrevilages: () => null } as any, { url: of([]) } as any);
    component.onViewClick({ row: { data: { id: 5, employeeId: 6, employeeName: 'Jane', date: '2026-01-01' } } });
    expect(service.get_TimesheetEntry_By_TimesheetId).toHaveBeenCalledWith(5);
    expect(component.selectedRowData.Project_Id).toBe(3);
    expect(component.selectedRowData.Activity_Id).toBe(4);
    expect(component.selectedRowData.Remarks).toBe('Work');
    expect(component.selectedRowData.Mintes).toBe(90);
    expect(component.isViewMode).toBeTrue();
  });

  it('uses the created header id in each timesheet entry request', () => {
    const service = {
      insert_Timesheet_Data: jasmine.createSpy().and.returnValue(of({
        success: true, data: { id: 125, employeeId: 22, hours: 8 },
      })),
      insert_TimesheetEntry_Data: jasmine.createSpy().and.returnValue(of({ success: true })),
    };
    const component = new TimeSheetComponent(service as any, {} as any, {} as any, {} as any,
      { getMenuPrevilages: () => null } as any, { url: of([]) } as any);
    spyOn(component, 'isCutoffTimePassed').and.returnValue(false);
    component.dataGrid = { instance: { getDataSource: () => ({ items: () => [] }),
      refresh: jasmine.createSpy('refresh') } } as any;
    component.onClickSaveNewData({ EmployeeId: 22, TimeSheetDate: '2026-10-14', entries: [
      { ProjectID: 4, ActivityID: 2, Remarks: 'Development work', Hour: 8, Minutes: 0, Module: 'Timesheet' },
    ] });
    expect(service.insert_Timesheet_Data).toHaveBeenCalledOnceWith({ employeeId: 22, date: '2026-10-14', hours: 8 });
    expect(service.insert_TimesheetEntry_Data).toHaveBeenCalledOnceWith({
      timesheetId: 125, projectId: 4, activityId: 2, remarks: 'Development work',
      minutes: 480, module: 'Timesheet',
    });
  });
});
