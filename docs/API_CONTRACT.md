# Timesheet API Contract

## Standard response format

All normal API responses use camel-case JSON. Successful data responses use this envelope:

```json
{
  "success": true,
  "message": "Optional human-readable message.",
  "data": {},
  "metadata": { "count": 1 },
  "traceId": "request-correlation-id"
}
```

`metadata.count` is supplied for collection responses. `message`, `metadata`, and `traceId` may be omitted when not applicable.

Operations with no resource body use:

```json
{ "success": true, "message": "Project deleted successfully." }
```

Failures use RFC 7807 `ProblemDetails`, with the appropriate HTTP status code:

```json
{
  "type": "https://httpstatuses.io/400",
  "title": "Validation failed",
  "status": 400,
  "detail": "One or more request values are invalid.",
  "instance": "/api/projects",
  "code": "validation_failed",
  "traceId": "request-correlation-id",
  "errors": { "name": ["Name is required."] }
}
```

## Common DTOs

| DTO | Fields | Use |
| --- | --- | --- |
| `ApiResponseDto<T>` | `success`, `message`, `data`, `metadata`, `traceId` | Item and collection results |
| `OperationResponseDto` | `success`, `message`, `traceId` | Successful commands without returned data |
| `PaginationRequestDto` | `pageNumber`, `pageSize` | Future paginated list endpoints |
| `PagedResponseDto<T>` | `success`, `data`, `pagination`, `traceId` | Future paginated lists |
| `DateRangeRequestDto` | `startDate`, `endDate` | Date-range report/filter requests |

## API endpoints

All resource DTO field names use camel case. `POST` and `PUT` request DTOs are separate from response DTOs. Routes retain their current names during the UI migration; a future REST-route version can be introduced after all UI clients are updated.

### Activity

| Method | Route | Request | Success `data` |
| --- | --- | --- | --- |
| POST | `/api/activity/list` | none | `ActivityResponseDto[]` |
| GET | `/api/activity/{id}` | route `id` | `ActivityResponseDto` |
| POST | `/api/activity/insert` | `CreateActivityRequestDto`: `name`, `isInactive` | operation result with created `id` |
| POST | `/api/activity/update` | `UpdateActivityRequestDto`: `id`, `name`, `isInactive` | operation result |
| POST | `/api/activity/delete/{id}` | route `id` | operation result |

`ActivityResponseDto`: `id`, `name`, `isInactive`.

### Project

| Method | Route | Request | Success `data` |
| --- | --- | --- | --- |
| GET | `/api/project/list` | none | `ProjectResponseDto[]` |
| GET | `/api/project/select/{id}` | route `id` | `ProjectResponseDto` |
| POST | `/api/project/insert` | `CreateProjectRequestDto`: `code`, `name`, `isInactive`, `employeeId` | `ProjectResponseDto` |
| POST | `/api/project/update` | `UpdateProjectRequestDto`: `id`, `code`, `name`, `isInactive`, `employeeId` | `ProjectResponseDto` |
| DELETE | `/api/project/delete/{id}` | route `id` | operation result |

`ProjectResponseDto`: `id`, `code`, `name`, `isInactive`, `employeeId`. `isInactive` is a JSON Boolean.

### Designation

| Method | Route | Request | Success `data` |
| --- | --- | --- | --- |
| GET | `/api/designation/list` | none | `DesignationResponseDto[]` |
| GET | `/api/designation/select/{id}` | route `id` | `DesignationResponseDto` |
| POST | `/api/designation/insert` | `CreateDesignationRequestDto`: `name` | `DesignationResponseDto` |
| PUT | `/api/designation/update` | `UpdateDesignationRequestDto`: `id`, `name` | `DesignationResponseDto` |
| DELETE | `/api/designation/delete/{id}` | route `id` | operation result |

`DesignationResponseDto`: `id`, `name`.

### Employee and authentication

| Method | Route | Request | Success `data` |
| --- | --- | --- | --- |
| GET | `/api/employee/schema` | none | project-schema columns |
| GET | `/api/employee/list` | none | `EmployeeResponseDto[]` |
| GET | `/api/employee/select/{id}` | route `id` | `EmployeeResponseDto` |
| POST | `/api/employee/insert` | `CreateEmployeeRequestDto` | `EmployeeResponseDto` |
| PUT | `/api/employee/update` | `UpdateEmployeeRequestDto` | `EmployeeResponseDto` |
| DELETE | `/api/employee/delete/{id}` | route `id` | operation result |
| POST | `/api/employee/login` | `LoginRequestDto`: `loginName`, `password` | login/authentication result |
| POST | `/api/employee/logout` | none | operation result |
| GET | `/api/employee/setup-2fa` | bearer token | MFA setup result |
| POST | `/api/employee/verify-login-2fa` | `VerifyMfaRequestDto`: `challengeToken`, `code`, `setupSecret` | login/authentication result |
| POST | `/api/employee/change-password` | `ChangePasswordRequestDto`: `userId`, `currentPassword`, `newPassword`, `isTwoFactorEnabled` | operation result |
| POST | `/api/employee/change-required-password` | `ChangeRequiredPasswordRequestDto` | operation result |
| POST | `/api/employee/reset2fa` | `ResetMfaRequestDto`: `employeeId` | operation result |
| GET | `/api/employee/check-email` | query `email`, optional `excludeId` | `{ exists }` |
| GET | `/api/employee/getdevicelogs` | query `employeeId`, `logDate` | device-log list |
| GET | `/api/employee/getuserlogsbydate` | query `logDate`, optional `employeeId` | attendance-log list |

Employee write fields: `employeeNumber`, `enrollmentNumber`, `name`, `address1`, `address2`, `address3`, `mobileNumber`, `whatsappNumber`, `email`, `alternateContactNumber`, `designationId`, `sex`, `dateOfJoin`, `isWorking`, `dateOfRelieving`, `remarks`, `loginName`, `isAdministrator`.

### Holiday and Saturday configuration

| Method | Route | Request | Success `data` |
| --- | --- | --- | --- |
| GET | `/api/holiday/list` | optional query `year` | `HolidayResponseDto[]` |
| GET | `/api/holiday/select/{id}` | route `id` | `HolidayResponseDto` |
| POST | `/api/holiday/insert` | `CreateHolidayRequestDto`: `name`, `date`, `type`, `description`, `repeatAnnually` | `HolidayResponseDto` |
| PUT | `/api/holiday/update` | `UpdateHolidayRequestDto`: `id` and create fields | `HolidayResponseDto` |
| DELETE | `/api/holiday/delete/{id}` | route `id` | operation result |
| GET | `/api/holiday/saturday-configs` | optional query `year` | `SaturdayConfigurationResponseDto[]` |
| POST | `/api/holiday/saturday-toggle` | `SetSaturdayStatusRequestDto`: `date`, `isOff` | `SaturdayConfigurationResponseDto` |

### Timesheet header and entry

| Method | Route | Request | Success `data` |
| --- | --- | --- | --- |
| POST | `/api/timesheetheader/list` | `TimesheetListRequestDto`: optional `date`, `employeeId`, `isAdmin` | `TimesheetResponseDto[]` |
| GET | `/api/timesheetheader/{id}` | route `id` | `TimesheetResponseDto` |
| POST | `/api/timesheetheader/insert` | `CreateTimesheetRequestDto` | operation result with created `id` |
| POST | `/api/timesheetheader/update` | `UpdateTimesheetRequestDto` | operation result |
| POST | `/api/timesheetheader/delete/{id}` | route `id` | operation result |
| GET | `/api/timesheetheader/cutoff-time` | none | cutoff-time result |
| POST | `/api/timesheetentry/list` | none | `TimesheetEntryResponseDto[]` |
| GET | `/api/timesheetentry/{id}` | route `id` | `TimesheetEntryResponseDto` |
| GET | `/api/timesheetentry/getbytimesheetid/{timesheetId?}` | optional route `timesheetId` | `TimesheetEntryResponseDto[]` |
| POST | `/api/timesheetentry/insert` | `CreateTimesheetEntryRequestDto` | operation result |
| POST | `/api/timesheetentry/update` | `UpdateTimesheetEntryRequestDto` | operation result |
| POST | `/api/timesheetentry/delete/{id}` | route `id` | operation result |
| DELETE | `/api/timesheetentry/deletebytimesheetid/{timesheetId}` | route `timesheetId` | operation result |

### Configuration, security, country, and customer information

| Method | Route | Request | Success `data` |
| --- | --- | --- | --- |
| GET | `/api/configuration` | none | configuration DTO |
| POST | `/api/configuration/save` | `SaveConfigurationRequestDto` | operation result |
| POST | `/api/securitysettings/list` | none | security-settings DTO |
| POST | `/api/securitysettings/save` | `SaveSecuritySettingsRequestDto` | operation result |
| POST | `/api/country/list` | none | country list |
| POST | `/api/customerinfo/getinfo` | none | customer-info DTO |

### Reporting and API support

| Method | Route | Request | Success `data` |
| --- | --- | --- | --- |
| GET | `/api/report/timesheet-summary` | optional query `startDate`, `endDate` | timesheet-summary list |
| GET | `/api/report/timesheet-summary-details` | query project/employee/activity and optional date range | timesheet-detail list |
| GET | `/api/report/monthly-attendance` | query `year`, `month`, optional `employeeId` | monthly-attendance list |
| GET | `/api/report/monthly-attendance-details` | query `year`, `month`, `employeeId` | attendance-detail list |
| GET | `/api/reports` | none | saved-report names |
| DELETE | `/api/reports/{name}` | route `name` | `204 No Content` |
| GET | `/api/reports/{name}/export` | route `name` | report-export payload |
| GET | `/api/test` | none | test status result |
| GET | `/api/test/project-schema` | none | project-schema columns |

## UI migration notes

1. Read `success` instead of `flag`.
2. Read `data` only from the common envelope.
3. Use standard HTTP error status codes and parse `ProblemDetails` for failed requests.
4. Use camel-case property names in every new request and response.
5. Send JSON Booleans (`true`/`false`), never integer Booleans (`1`/`0`).
6. Do not expect passwords, MFA secrets, or legacy menu payloads from normal employee responses.

---

# DTO reference

This reference is generated from the current DTO source under `src/Timesheet.Api/DTOs`. JSON names use camel case unless a `JsonPropertyName` override is shown in the **JSON field** column. `?` means that the value may be `null`.

## Common DTOs

### `ApiResponseDto<T>` — response

| JSON field | C# type | Required | Description |
| --- | --- | --- | --- |
| `success` | `bool` | Yes | Indicates a successful request. |
| `message` | `string?` | No | Optional human-readable result message. |
| `data` | `T?` | No | The endpoint-specific result body. |
| `metadata` | `ResponseMetadataDto?` | No | Optional result metadata. |
| `traceId` | `string?` | No | Correlation identifier for support and logs. |

### `OperationResponseDto` — response

| JSON field | C# type | Required | Description |
| --- | --- | --- | --- |
| `success` | `bool` | Yes | Indicates a successful operation. |
| `message` | `string?` | No | Operation result message. |
| `traceId` | `string?` | No | Correlation identifier. |

### Collection and paging DTOs

| DTO | JSON field | C# type | Rules / description |
| --- | --- | --- | --- |
| `ResponseMetadataDto` | `count` | `int?` | Number of items returned. |
| `PaginationRequestDto` | `pageNumber` | `int` | Default `1`; minimum `1`. |
| `PaginationRequestDto` | `pageSize` | `int` | Default `20`; range `1`–`100`. |
| `PaginationMetadataDto` | `pageNumber` | `int` | Current page. |
| `PaginationMetadataDto` | `pageSize` | `int` | Requested page size. |
| `PaginationMetadataDto` | `totalItems` | `int` | Total matching records. |
| `PaginationMetadataDto` | `totalPages` | `int` | Total pages. |
| `PaginationMetadataDto` | `hasPreviousPage` | `bool` | Whether a prior page exists. |
| `PaginationMetadataDto` | `hasNextPage` | `bool` | Whether a next page exists. |
| `PagedResponseDto<T>` | `success` | `bool` | Always `true` for a successful result. |
| `PagedResponseDto<T>` | `data` | `IReadOnlyList<T>` | Current page records. |
| `PagedResponseDto<T>` | `pagination` | `PaginationMetadataDto` | Paging details. |
| `PagedResponseDto<T>` | `traceId` | `string?` | Correlation identifier. |
| `DateRangeRequestDto` | `startDate` | `DateOnly?` | Inclusive request start date. |
| `DateRangeRequestDto` | `endDate` | `DateOnly?` | Inclusive request end date. |

## Activity DTOs

### `CreateActivityRequestDto` — request

| JSON field | C# type | Required | Validation |
| --- | --- | --- | --- |
| `name` | `string` | Yes | Maximum length `255`. |
| `isInactive` | `int` | No | Current implementation accepts an integer status. |

### `UpdateActivityRequestDto` — request

| JSON field | C# type | Required | Validation |
| --- | --- | --- | --- |
| `id` | `int` | Yes | Minimum `1`. |
| `name` | `string` | Yes | Maximum length `255`. |
| `isInactive` | `int` | No | Current implementation accepts an integer status. |

### `ActivityResponseDto` — response data

| JSON field | C# type | Description |
| --- | --- | --- |
| `id` | `int` | Activity identifier. |
| `name` | `string` | Activity name. |
| `isInactive` | `int` | Activity status. |

## Project DTOs

### `CreateProjectRequestDto` — request

| JSON field | C# type | Required | Description |
| --- | --- | --- | --- |
| `code` | `string` | No | Project code; an empty value is handled as a database null. |
| `name` | `string` | No | Project name. |
| `isInactive` | `int` | No | Current request contract: `0` or `1`. |
| `employeeId` | `int?` | No | Optional related employee identifier. |

### `UpdateProjectRequestDto` — request

| JSON field | C# type | Required | Description |
| --- | --- | --- | --- |
| `id` | `int` | Yes | Project identifier. |
| `code` | `string` | No | Project code. |
| `name` | `string` | No | Project name. |
| `isInactive` | `int` | No | Current request contract: `0` or `1`. |
| `employeeId` | `int?` | No | Optional related employee identifier. |

### `ProjectResponseDto` — response data

| JSON field | C# type | Description |
| --- | --- | --- |
| `id` | `int` | Project identifier. |
| `code` | `string` | Project code. |
| `name` | `string` | Project name. |
| `isInactive` | `bool` | Whether the project is inactive. |
| `employeeId` | `int?` | Related employee identifier. |

## Designation DTOs

### `CreateDesignationRequestDto` — request

| JSON field | C# type | Required | Validation |
| --- | --- | --- | --- |
| `name` | `string` | Yes | Length `2`–`255`. |

### `UpdateDesignationRequestDto` — request

| JSON field | C# type | Required | Validation |
| --- | --- | --- | --- |
| `id` | `int` | Yes | Minimum `1`. |
| `name` | `string` | Yes | Length `2`–`255`. |

### `DesignationResponseDto` — response data

| JSON field | C# type | Description |
| --- | --- | --- |
| `id` | `int` | Designation identifier. |
| `name` | `string` | Designation name. |

## Employee and authentication DTOs

### `EmployeeWriteDto` — shared request base

| JSON field | C# type | Required | Validation / description |
| --- | --- | --- | --- |
| `EmployeeNo` | `string` | No | JSON override; maximum length `50`. |
| `EnrollmentNo` | `int?` | No | JSON override. |
| `EmployeeName` | `string` | No | JSON override. |
| `address1` | `string` | No | Maximum length `250`. |
| `address2` | `string` | No | Maximum length `250`. |
| `address3` | `string` | No | Maximum length `250`. |
| `MobileNo` | `string` | No | JSON override; maximum length `50`. |
| `WhatsappNo` | `string` | No | JSON override; maximum length `50`. |
| `EmailID` | `string` | No | JSON override. |
| `AlternateContactNo` | `string` | No | JSON override; maximum length `50`. |
| `DesignationID` | `int?` | No | JSON override. |
| `sex` | `int?` | No | Employee sex code. |
| `dateOfJoin` | `DateTime?` | No | Joining timestamp. |
| `isWorking` | `bool` | No | Current employment status. |
| `DateofRelieving` | `DateTime?` | No | JSON override; relieving timestamp. |
| `remarks` | `string` | No | Maximum length `2000`. |
| `loginName` | `string` | No | Login name. |
| `isAdmin` | `bool` | No | JSON override; administrator status. |

### `CreateEmployeeRequestDto` — request

Includes all `EmployeeWriteDto` fields plus:

| JSON field | C# type | Required | Description |
| --- | --- | --- | --- |
| `LoginPassword` | `string?` | No | Legacy JSON override currently accepted as the create password. |
| `password` | `string?` | No | Internal property; ignored during JSON serialization and binding. |

### `UpdateEmployeeRequestDto` — request

Includes all `EmployeeWriteDto` fields plus:

| JSON field | C# type | Required | Description |
| --- | --- | --- | --- |
| `ID` | `int` | Yes | Legacy JSON override for employee identifier. |
| `loginPassword` | `string?` | No | Optional password update. |
| `twoFactorSecretKey` | `string?` | No | Optional MFA secret update. |
| `isTwoFactorEnabled` | `bool` | No | MFA enabled status. |

### `EmployeeResponseDto` — response data

| JSON field | C# type |
| --- | --- |
| `id` | `int` |
| `employeeNumber` | `string` |
| `enrollmentNumber` | `int?` |
| `name` | `string` |
| `address1` | `string` |
| `address2` | `string` |
| `address3` | `string` |
| `mobileNumber` | `string` |
| `whatsappNumber` | `string` |
| `email` | `string` |
| `alternateContactNumber` | `string` |
| `designationId` | `int?` |
| `designationName` | `string` |
| `sex` | `int?` |
| `dateOfJoin` | `DateTime?` |
| `isWorking` | `bool` |
| `dateOfRelieving` | `DateTime?` |
| `remarks` | `string` |
| `loginName` | `string` |
| `isAdministrator` | `bool` |
| `isTwoFactorEnabled` | `bool` |
| `mustChangePassword` | `bool` |

### Authentication-related requests and responses

| DTO | JSON field | C# type | Required / validation |
| --- | --- | --- | --- |
| `LoginRequestDto` | `loginName` | `string` | Required. |
| `LoginRequestDto` | `password` | `string` | Required. |
| `VerifyMfaRequestDto` | `TempToken` | `string?` | JSON override for challenge token. |
| `VerifyMfaRequestDto` | `code` | `string` | Required; exactly six digits. |
| `VerifyMfaRequestDto` | `SecretKey` | `string?` | JSON override for initial MFA secret. |
| `ChangePasswordRequestDto` | `userID` | `int` | Target user identifier. |
| `ChangePasswordRequestDto` | `OldPassword` | `string` | Required; JSON override. |
| `ChangePasswordRequestDto` | `newPassword` | `string` | Required. |
| `ChangePasswordRequestDto` | `isTwoFactorEnabled` | `bool` | MFA setting. |
| `ChangeRequiredPasswordRequestDto` | `challengeToken` | `string` | Required. |
| `ResetMfaRequestDto` | `employeeId` | `int` | Required; minimum `1`. |
| `AuthenticationResponseDto` | `employee` | `EmployeeResponseDto` | Authenticated employee. |
| `AuthenticationResponseDto` | `accessToken` | `string?` | Bearer token. |
| `AuthenticationResponseDto` | `requiresPasswordChange` | `bool` | Password-change requirement. |
| `AuthenticationResponseDto` | `requiresMfa` | `bool` | MFA challenge requirement. |
| `AuthenticationResponseDto` | `isMfaSetupRequired` | `bool` | MFA-enrolment requirement. |
| `AuthenticationResponseDto` | `challengeToken` | `string?` | MFA/password challenge token. |
| `AuthenticationResponseDto` | `mfaSetupKey` | `string?` | MFA setup key. |
| `EmailExistsResponseDto` | `exists` | `bool` | Email availability result. |
| `DeviceLogResponseDto` | `time` | `TimeSpan` | Device log time. |
| `AttendanceLogResponseDto` | `employeeId` | `int` | Employee identifier. |
| `AttendanceLogResponseDto` | `employeeName` | `string` | Employee name. |
| `AttendanceLogResponseDto` | `designation` | `string` | Designation. |
| `AttendanceLogResponseDto` | `MinTime` | `string` | JSON override; first device-log time. |
| `AttendanceLogResponseDto` | `MaxTime` | `string` | JSON override; last device-log time. |
| `AttendanceLogResponseDto` | `totalHours` | `string` | Formatted duration. |
| `AttendanceLogResponseDto` | `status` | `string` | Attendance status. |
| `MfaSetupResponseDto` | `secret` | `string` | MFA setup secret. |

## Holiday DTOs

### Create/update requests

| DTO | JSON field | C# type | Required / validation |
| --- | --- | --- | --- |
| `CreateHolidayRequestDto` | `name` | `string` | Maximum length `150`. |
| `CreateHolidayRequestDto` | `date` | `DateTime` | Holiday date/time. |
| `CreateHolidayRequestDto` | `type` | `string` | Maximum length `50`; default `Company Holiday`. |
| `CreateHolidayRequestDto` | `description` | `string?` | Maximum length `500`. |
| `CreateHolidayRequestDto` | `repeatAnnually` | `bool` | Default `true`. |
| `UpdateHolidayRequestDto` | `id` | `int` | Required; minimum `1`. |
| `SetSaturdayStatusRequestDto` | `date` | `DateTime` | Saturday date/time. |
| `SetSaturdayStatusRequestDto` | `isOff` | `bool` | Saturday off status. |

### Holiday responses

| DTO | JSON field | C# type |
| --- | --- | --- |
| `HolidayResponseDto` | `id` | `int` |
| `HolidayResponseDto` | `name` | `string` |
| `HolidayResponseDto` | `date` | `DateTime` |
| `HolidayResponseDto` | `type` | `string` |
| `HolidayResponseDto` | `description` | `string?` |
| `HolidayResponseDto` | `repeatAnnually` | `bool` |
| `SaturdayConfigurationResponseDto` | `id` | `int` |
| `SaturdayConfigurationResponseDto` | `date` | `DateTime` |
| `SaturdayConfigurationResponseDto` | `isOff` | `bool` |
| `SaturdayConfigurationResponseDto` | `updatedDate` | `DateTime?` |

## Timesheet DTOs

### Header request DTOs

| DTO | JSON field | C# type | Required / validation |
| --- | --- | --- | --- |
| `TimesheetListRequestDto` | `date` | `DateTime?` | Optional date filter. |
| `TimesheetListRequestDto` | `employeeId` | `int?` | Optional; minimum `1` when supplied. |
| `TimesheetListRequestDto` | `isAdmin` | `bool?` | Optional administrator filter. |
| `CreateTimesheetRequestDto` | `EmployeeID` | `int` | Required; minimum `1`; JSON override. |
| `CreateTimesheetRequestDto` | `TimesheetDate` | `DateTime` | JSON override. |
| `CreateTimesheetRequestDto` | `hours` | `decimal` | Range `0`–`24`. |
| `CreateTimesheetRequestDto` | `remarks` | `string` | Maximum length `250`. |
| `CreateTimesheetRequestDto` | `ProjectID` | `int?` | JSON override; minimum `1` when supplied. |
| `CreateTimesheetRequestDto` | `isAdmin` | `bool?` | Optional administrator flag. |
| `UpdateTimesheetRequestDto` | `ID` | `int` | JSON override for timesheet identifier. |

### Entry request DTOs

| DTO | JSON field | C# type | Required / validation |
| --- | --- | --- | --- |
| `CreateTimesheetEntryRequestDto` | `TimesheetID` | `int` | Required; minimum `1`; JSON override. |
| `CreateTimesheetEntryRequestDto` | `ProjectID` | `int` | Required; minimum `1`; JSON override. |
| `CreateTimesheetEntryRequestDto` | `ActivityID` | `int` | Required; minimum `1`; JSON override. |
| `CreateTimesheetEntryRequestDto` | `remarks` | `string` | Optional remarks. |
| `CreateTimesheetEntryRequestDto` | `minutes` | `int` | Required; range `1`–`1440`. |
| `CreateTimesheetEntryRequestDto` | `module` | `string` | Maximum length `255`. |
| `UpdateTimesheetEntryRequestDto` | `ID` | `int` | JSON override for entry identifier. |

### Timesheet responses

| DTO | JSON field | C# type |
| --- | --- | --- |
| `TimesheetResponseDto` | `id` | `int` |
| `TimesheetResponseDto` | `employeeId` | `int` |
| `TimesheetResponseDto` | `employeeNumber` | `string` |
| `TimesheetResponseDto` | `enrollmentNumber` | `int?` |
| `TimesheetResponseDto` | `date` | `DateTime` |
| `TimesheetResponseDto` | `hours` | `decimal` |
| `TimesheetResponseDto` | `remarks` | `string` |
| `TimesheetResponseDto` | `projectId` | `int?` |
| `TimesheetResponseDto` | `projectCode` | `string` |
| `TimesheetResponseDto` | `employeeName` | `string` |
| `TimesheetResponseDto` | `timeOfEntry` | `TimeSpan?` |
| `TimesheetResponseDto` | `isAdministrator` | `bool` |
| `TimesheetEntryResponseDto` | `id` | `int` |
| `TimesheetEntryResponseDto` | `timesheetId` | `int` |
| `TimesheetEntryResponseDto` | `projectId` | `int` |
| `TimesheetEntryResponseDto` | `activityId` | `int` |
| `TimesheetEntryResponseDto` | `remarks` | `string` |
| `TimesheetEntryResponseDto` | `minutes` | `int` |
| `TimesheetEntryResponseDto` | `module` | `string` |
| `CutoffTimeResponseDto` | `cutoffTime` | `TimeSpan?` |

## Configuration, country, security, and report DTOs

| DTO | JSON field | C# type | Rules / description |
| --- | --- | --- | --- |
| `SaveConfigurationRequestDto` | `timesheetCutoffTime` | `TimeSpan` | Default `23:00:00`. |
| `SaveConfigurationRequestDto` | `halfDayMinutes` | `int` | Range `1`–`1440`; default `240`. |
| `SaveConfigurationRequestDto` | `fullDayMinutes` | `int` | Range `1`–`1440`; default `480`. |
| `ConfigurationResponseDto` | `id` | `int?` | Configuration identifier. |
| `ConfigurationResponseDto` | `timesheetCutoffTime` | `TimeSpan` | Cutoff time. |
| `ConfigurationResponseDto` | `halfDayMinutes` | `int` | Half-day minutes. |
| `ConfigurationResponseDto` | `fullDayMinutes` | `int` | Full-day minutes. |
| `CountryDialingCodeDto` | `code` | `string` | Country dialing code. |
| `CountryDialingCodeDto` | `text` | `string` | Country name/display text. |
| `CountryDialingCodeDto` | `flagUrl` | `string` | Flag image URL. |
| `CustomerInfoResponseDto` | `status` | `string` | Customer-information status. |
| `CustomerInfoResponseDto` | `message` | `string` | Customer-information message. |
| `ProjectSchemaColumnResponseDto` | `Col` | `string` | JSON override; database column name. |
| `ProjectSchemaColumnResponseDto` | `Type` | `string` | JSON override; database data type. |
| `TimesheetSummaryResponseDto` | `projectName` | `string` | Report project name. |
| `TimesheetSummaryResponseDto` | `employeeName` | `string` | Report employee name. |
| `TimesheetSummaryResponseDto` | `activityName` | `string` | Report activity name. |
| `TimesheetSummaryResponseDto` | `date` | `DateTime` | Report date. |
| `TimesheetSummaryResponseDto` | `totalHours` | `decimal` | Reported hours. |
| `TimesheetDetailResponseDto` | `date` | `DateTime` | Entry date. |
| `TimesheetDetailResponseDto` | `activity` | `string` | Activity name. |
| `TimesheetDetailResponseDto` | `description` | `string` | Entry description. |
| `TimesheetDetailResponseDto` | `totalHours` | `decimal` | Entry hours. |

### `SecuritySettingsDto` — request/response base

| JSON field | C# type | Validation / description |
| --- | --- | --- |
| `id` | `int` | Settings identifier. |
| `passwordValidationRequired` | `bool` | Password validation enabled. |
| `minimumLength` | `int` | Range `8`–`128`. |
| `numbers` | `bool` | Require a number. |
| `uppercaseCharacters` | `bool` | Require uppercase characters. |
| `lowercaseCharacters` | `bool` | Require lowercase characters. |
| `specialCharacters` | `bool` | Require special characters. |
| `accountLockAttempt` | `int` | Range `1`–`100`. |
| `accountLockDuration` | `int` | Range `1`–`10080`. |
| `accountLockFailedLogin` | `int` | Failed-log-in lock setting. |
| `disableUserOnInactiveDays` | `int` | Inactivity threshold. |
| `EnableMFA` | `bool` | JSON override; MFA enabled. |
| `MFACustom` | `bool` | JSON override; custom MFA enabled. |
| `MFAEmail` | `bool` | JSON override; email MFA enabled. |
| `MFAGoogle` | `bool` | JSON override; Google MFA enabled. |
| `MFAMicrosoft` | `bool` | JSON override; Microsoft MFA enabled. |
| `MFAOnLogin` | `bool` | JSON override; require MFA at login. |
| `MFAOnPasswordChange` | `bool` | JSON override; require MFA at password change. |
| `MFASMS` | `bool` | JSON override; SMS MFA enabled. |
| `MFASingleToken` | `bool` | JSON override; use a single MFA token. |
| `MFAWhatsapp` | `bool` | JSON override; WhatsApp MFA enabled. |
| `passwordAge` | `int` | Password age setting. |
| `passwordRepeatCycle` | `int` | Password history setting. |
| `sessionTimeoutMinutes` | `int` | Range `1`–`1440`. |
| `unauthorizedBannerMessage` | `string` | Maximum length `2000`. |
| `userMustChangePasswordOnLogin` | `bool` | Force password change at login. |

`SaveSecuritySettingsRequestDto` and `SecuritySettingsResponseDto` inherit all `SecuritySettingsDto` fields.

### Monthly attendance report DTOs — response data

| DTO | JSON field | C# type |
| --- | --- | --- |
| `MonthlyAttendanceSummaryResponseDto` | `employeeId` | `int` |
| `MonthlyAttendanceSummaryResponseDto` | `employeeNumber` | `string` |
| `MonthlyAttendanceSummaryResponseDto` | `employeeName` | `string` |
| `MonthlyAttendanceSummaryResponseDto` | `year` | `int` |
| `MonthlyAttendanceSummaryResponseDto` | `month` | `int` |
| `MonthlyAttendanceSummaryResponseDto` | `totalMonthDays` | `int` |
| `MonthlyAttendanceSummaryResponseDto` | `totalCompanyOffDays` | `int` |
| `MonthlyAttendanceSummaryResponseDto` | `totalMonthWorkingDays` | `int` |
| `MonthlyAttendanceSummaryResponseDto` | `expectedWorkingDaysToDate` | `int` |
| `MonthlyAttendanceSummaryResponseDto` | `daysWorkedOnWorkingDays` | `int` |
| `MonthlyAttendanceSummaryResponseDto` | `totalLeaves` | `int` |
| `MonthlyAttendanceSummaryResponseDto` | `halfDays` | `int` |
| `MonthlyAttendanceSummaryResponseDto` | `extraWeekendWorkedDays` | `int` |
| `MonthlyAttendanceSummaryResponseDto` | `totalDaysWorked` | `int` |
| `MonthlyAttendanceSummaryResponseDto` | `totalHoursWorked` | `decimal` |
| `MonthlyAttendanceSummaryResponseDto` | `attendancePercentage` | `double` |
| `MonthlyAttendanceDetailResponseDto` | `employeeId` | `int` |
| `MonthlyAttendanceDetailResponseDto` | `employeeName` | `string` |
| `MonthlyAttendanceDetailResponseDto` | `date` | `DateTime` |
| `MonthlyAttendanceDetailResponseDto` | `dayName` | `string` |
| `MonthlyAttendanceDetailResponseDto` | `dayTypeDescription` | `string` |
| `MonthlyAttendanceDetailResponseDto` | `isCompanyOffDay` | `bool` |
| `MonthlyAttendanceDetailResponseDto` | `loggedMinutes` | `int` |
| `MonthlyAttendanceDetailResponseDto` | `loggedHours` | `decimal` |
| `MonthlyAttendanceDetailResponseDto` | `dayStatus` | `string` |

## Transitional legacy DTOs

The following DTOs still exist because some controllers and mapping code have not yet been renamed. They are transitional and must not be selected for new UI work. Their public envelope is standardized by the response filter.

### `LegacyResponseDto<T>` — transitional response envelope

| Serialized JSON field | C# type | Description |
| --- | --- | --- |
| `success` | `bool` | Derived from the internal legacy flag. |
| `message` | `string` | Derived from the internal legacy message. |
| `data` | `T?` | Endpoint-specific data. |
| `metadata` | `ResponseMetadataDto?` | Collection count when available. |
| `traceId` | `string?` | Optional correlation identifier. |

### `LegacyMutationResponseDto` — transitional operation envelope

| Serialized JSON field | C# type | Description |
| --- | --- | --- |
| `success` | `bool` | Derived from the internal legacy flag. |
| `message` | `string` | Derived from the internal legacy message. |
| `data.id` | `int?` | Present when a creation supplies an identifier. |
| `traceId` | `string?` | Optional correlation identifier. |

### `LegacyAuthenticationResponseDto` — transitional response data

| JSON field | C# type |
| --- | --- |
| `flag` | `string` |
| `message` | `string` |
| `data` | `LegacyEmployeeResponseDto?` |
| `menus` | `IReadOnlyList<object>?` |
| `requires2FA` | `bool` |
| `isSetupRequired` | `bool` |
| `requiresPasswordChange` | `bool` |
| `tempToken` | `string?` |
| `mfaProvider` | `string?` |

### `LegacyEmployeeResponseDto` — transitional response data

| JSON field | C# type |
| --- | --- |
| `ID` | `int` |
| `EmployeeNo` | `string` |
| `EnrollmentNo` | `int?` |
| `EmployeeName` | `string` |
| `Address1` | `string` |
| `Address2` | `string` |
| `Address3` | `string` |
| `MobileNo` | `string` |
| `WhatsappNo` | `string` |
| `EmailID` | `string` |
| `AlternateContactNo` | `string` |
| `DesignationID` | `int?` |
| `DesignationName` | `string` |
| `Sex` | `int?` |
| `SexName` | `string` |
| `DateOfJoin` | `DateTime?` |
| `IsWorking` | `bool` |
| `DateofRelieving` | `DateTime?` |
| `Remarks` | `string` |
| `LoginPassword` | `string` |
| `Token` | `string?` |
| `TwoFactorSecretKey` | `string` |
| `IsTwoFactorEnabled` | `bool` |
| `LoginName` | `string` |
| `UserID` | `int` |
| `PhotoFile` | `string?` |
| `UserRoleName` | `string` |
| `FailedLoginAttempts` | `int` |
| `LockOutTime` | `DateTime?` |
| `LastFailedLoginTime` | `DateTime?` |
| `MustChangePassword` | `bool` |
| `isAdmin` | `bool` |
