// Employee responses use camel case; write DTOs retain the documented JSON overrides.
export function employeeResponseToForm(e: any): any {
  return {
    ID: e.id, EmployeeNo: e.employeeNumber, EnrollmentNo: e.enrollmentNumber,
    EmployeeName: e.name, Address1: e.address1, Address2: e.address2, Address3: e.address3,
    MobileNo: e.mobileNumber, WhatsappNo: e.whatsappNumber, EmailID: e.email,
    AlternateContactNo: e.alternateContactNumber, DesignationID: e.designationId,
    Sex: e.sex, DateOfJoin: e.dateOfJoin, IsWorking: e.isWorking,
    DateofRelieving: e.dateOfRelieving, Remarks: e.remarks, LoginName: e.loginName,
    isAdmin: e.isAdministrator, IsTwoFactorEnabled: e.isTwoFactorEnabled, SNo: e.SNo
  };
}

export function employeeFormToRequest(e: any, update: boolean): any {
  const request: any = {
    employeeNumber: e.EmployeeNo || '', enrollmentNumber: e.EnrollmentNo ?? null,
    name: e.EmployeeName || '', address1: e.Address1 || '', address2: e.Address2 || '',
    address3: e.Address3 || '', mobileNumber: e.MobileNo || '', whatsappNumber: e.WhatsappNo || '',
    email: e.EmailID || '', alternateContactNumber: e.AlternateContactNo || '',
    designationId: e.DesignationID ?? null, sex: e.Sex ?? null, dateOfJoin: e.DateOfJoin ?? null,
    isWorking: !!e.IsWorking, dateOfRelieving: e.DateofRelieving ?? null,
    remarks: e.Remarks || '', loginName: e.LoginName || '', isAdministrator: !!e.isAdmin
  };
  if (update) {
    request.id = e.ID;
    if (e.LoginPassword) request.loginPassword = e.LoginPassword;
    request.isTwoFactorEnabled = !!e.IsTwoFactorEnabled;
  } else if (e.LoginPassword) {
    request.password = e.LoginPassword;
  }
  return request;
}
