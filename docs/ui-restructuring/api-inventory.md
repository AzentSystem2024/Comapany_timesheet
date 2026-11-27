# UI-01 API inventory

All URLs below are relative to `ConfigService.apiBaseUrl`, loaded at runtime from `/assets/config.json` (the checked-in value points to `http://timesheetapi.diligenzit.com/api/`). `AuthService` also calls the public `https://api.ipify.org/?format=json`. The endpoint list is derived from client call sites; backend contracts were not available.

## API ownership map

| Client owner | Feature families / endpoints | Consumers |
|---|---|---|
| `AuthService` | `test`, `CustomerInfo/getinfo`, login/authentication endpoint, recovery/reset endpoints, security-policy retrieval, OTP/MFA-related calls, post-office credential verification | Login, reset, two-step verification and password forms |
| `DataService` | `Dashboard/getDashboardData`; `user/useractivity`; `Facility/getLastTransactionDate`, `facility/facilitydetails`, `facility/importclaim`, `facility/importremittance`, `facility/synchclaim`, `facility/synchremittance`, `facility/process`; `downloadsettings/*`; `emailscheduler/*`; `dropdown`; `facility/getAllUserFacility`; `accountHead/*`; `accountGroup/Insert`; `listGroupHead/list`; `grouplist/list`; `ClinicalCostingProcess/viewCostingXml`, `ClinicalCostingProcess/viewXml` | Shell activity logging, analytics, operations, imports/sync/process, email scheduling, accounts/ledger, costing views |
| `MasterReportService` | `userrole/*`; `Activity/list`; `speciality/*`; `insurancecompany/*`; `facility/*`; `facilitytype/*`; facility group/region; CPT master/type; denial/category/type; clinician; insurance classification; employee/user lookup and insert/update/delete/check-email methods; generic dropdown and device logs | User levels, employee/user, reference masters, popup forms, facility/reference administration |
| `ReportService` (`Report-data.service.ts`) | `reports/claimdetailswithactivity/parametervalues`; `costReconciliation/*`; `singleclaimdetails/*`; `clinicianwiserevenue/*`; `claimdetails/*`; `ClinicalCostingProcess/clinicalCostingSummary*`; `claimwisecosting/*`; `ClaimDetailsWithActivity/*`; `departmentwise/*`; `cptLedgerWiseSummary/*`; `Report/timesheet-summary*`; `Report/monthly-attendance*` | Report pages, report grids, analytics/report exports |
| `ReportEngineService` | `userreports/insert`; `singleclaimdetails/updateCostDepartment`; `singleclaimdetails/updateQtyWeightage` | Report designer/viewer and claim/activity editing |
| `SystemServicesService` | Country list plus system/configuration/security-policy, user activity/session and configuration endpoint families | Configuration, security policy, inactivity service, employee/user forms |
| `HolidayService` | `Holiday/list`, `Holiday/select/:id`, `Holiday/insert`, `Holiday/update`, `Holiday/delete/:id`, `Holiday/saturday-configs`, `Holiday/saturday-toggle` | Calendar and holiday dialogs |
| Direct component calls | `UserLogComponent` uses `HttpClient` directly for its log endpoints; dashboard uses direct `HttpClient` for report catalog/delete/export flows | User log and report dashboard |

## Operation classification

- CRUD is predominantly implemented as POST-based `list`, `insert`, `update`, and `delete/:id` endpoints in master services. Holiday uses GET/POST/PUT/DELETE.
- Reads include dashboard, dropdown, facility, role/menu, report data, logs, security policy, calendar, and report catalog.
- Writes include master CRUD, timesheet save/update, holiday CRUD, import/sync/process actions, email scheduling, saved reports, costing department/quantity updates, and Saturday toggles.
- Exports are client-side grid exports to PDF/XLSX; they do not appear as API downloads in the inspected shared exporter.

## Cross-cutting API behavior

`AuthInterceptor` attaches authentication information to requests. User IDs are read from `sessionStorage`; token/log data and menu privileges are read from `localStorage`. Request typing is mostly `any`, and response flags commonly use string/number values such as `flag === '1'` or `Flag === 1`.

## API risks and unverified items

- Multiple broad services mix unrelated endpoint families, especially `DataService` and `MasterReportService`.
- Some methods retrieve `userid` but do not include it in the request body, so authorization and server scoping need backend confirmation.
- Exact login URL, payload/response schemas, error contracts, pagination, server-side filtering and role enforcement cannot be verified without the API repository or an approved integration environment.
- Runtime config contains an HTTP API host; transport/security expectations require product and deployment confirmation.
