import { employeeFormToRequest } from './employee-dto';

describe('employee request DTO mapping', () => {
  const form = { ID: 22, EmployeeNo: 'RITS0124', EnrollmentNo: 114, EmployeeName: 'Abhirag',
    EmailID: 'a@example.com', DesignationID: 9, IsWorking: true, isAdmin: true, LoginPassword: 'secret' };

  it('uses camel-case names and password for creation', () => {
    const request = employeeFormToRequest(form, false);
    expect(request.employeeNumber).toBe('RITS0124');
    expect(request.enrollmentNumber).toBe(114);
    expect(request.name).toBe('Abhirag');
    expect(request.email).toBe('a@example.com');
    expect(request.designationId).toBe(9);
    expect(request.isAdministrator).toBeTrue();
    expect(request.password).toBe('secret');
    expect(request.EmployeeNo).toBeUndefined();
    expect(request.LoginPassword).toBeUndefined();
  });

  it('uses id and the existing update password field', () => {
    const request = employeeFormToRequest(form, true);
    expect(request.id).toBe(22);
    expect(request.loginPassword).toBe('secret');
    expect(request.ID).toBeUndefined();
  });
});
