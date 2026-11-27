# UI-01 feature inventory

## Scope and evidence

This inventory is based on the checked-in Angular source, templates, services, route configuration, `package.json`, and the runtime menu transformation. It is an assessment only; application source was not changed. Existing user modifications in `src/assets/config.dev.json`, `src/assets/config.json`, `src/environments/environment.ts`, and `src/environments/environment.prod.ts` were preserved.

The repository contains more than the four apparent business areas. In particular, authentication, security/system administration, reporting, calendar/holiday administration, account/ledger operations, facility/clinical-costing integrations, and dashboard/report-designer functionality must remain in the parity scope.

## Feature catalogue

| Area | Pages / dialogs | Observed behavior | CRUD, rules, filters, exports |
|---|---|---|---|
| Authentication and account recovery | Login, create account, reset password, change-password recovery route, two-step verification, password dialogs, profile change password | Login stores `logData`, token/session identifiers and server-supplied menu data; supports forced password change, OTP/MFA and password policy | Email/phone and password validation; password complexity comes from security policy; OTP entry/resend/countdown; login and recovery APIs; no route-level role guard beyond the shared auth guard |
| Workforce / identity masters | Employee Master, User, User Levels Master; new/edit employee, new/edit user, user-level, reset-password dialogs | Employee/user and role administration; facility/role assignment; device-log lookup; generated/reset passwords | Required fields, email/mobile validation, duplicate-email checks, password policy; admin-only UI paths; add/edit/delete controlled partly by menu `CanAdd/CanEdit/CanDelete` flags |
| Reference masters | Designation, Projects; designation/project dialogs; legacy aliases `speciality`, `clinician-profession`, `clinician-category` | List, create, edit and delete reference rows; aliases redirect to current pages and menu code rewrites legacy labels | Required project name/status and DevExtreme validation; grid filters/search/row editing and Excel export are present; exact server-side rules require API contract |
| Timesheet operations | Timesheet, new/edit timesheet dialogs | Date/user/project/activity selection, multi-entry save/update and totals | At least one entry; hours/minutes required per row; total cannot exceed 24 hours per day; non-admin cutoff prevents same-day late changes; totals normalize minutes and display `xh ym`; employee scope differs for admin/non-admin |
| Operational calendar | Calendar, holiday add/edit/view dialogs | Month/year calendar, upcoming holiday list, holiday detail, annual recurrence and Saturday configuration | Admin-only add/edit/delete/toggle; duplicate-date and regular-holiday checks; Saturday configuration drives working/off-day labels; public/company holiday types |
| Reports and analytics | Analytics dashboard, timesheet summary, attendance, user log, report dashboard/viewer, report designer | Dashboard charts, report grids, report designer/viewer, timesheet and attendance reports, audit/user-log views | Date/year/month/employee/project/activity filters; grid filtering/search/summary; PDF/XLSX export through DevExtreme + ExcelJS/jsPDF; saved/memorized report and report deletion; exact report catalog is partly server-provided |
| Clinical/costing operations | Runtime menu/API-backed operations; no dedicated route for every service method is visible in the inspected routing file | Facility selection, claim/remittance import, sync, processing, downloads, costing XML/clinical-costing summaries, claim/activity updates | Import file payloads, facility/date filters, process/sync actions, claim cost/quantity/department updates; server behavior and menu exposure require backend/runtime confirmation |
| Accounts and ledger | API-backed functionality referenced by `DataService`; page routes are not present in `app-routing.module.ts` | Account head/group, ledger group and attached-ledger operations | List/select/insert/update/delete endpoint families; not verifiable as reachable UI from this repository's route table |
| System administration | Security Policy, Configuration | Password policy, MFA/security options, configuration and system settings | Numeric/boolean/radio controls; policy values affect login, reset and employee/user password validation; admin filtering in navigation |
| Navigation, shell and session UX | Side-nav shell, tabs, drawer, user panel/header/footer, theme switcher, about | Runtime menu from local storage; synthetic Reports/System/Operations groups; tab reuse, drag/reorder/close; responsive drawer; activity logging | Admin gets broader menu/default route; non-admin hides Reports/System; route reuse whitelist is tab-driven; page open/close activity is logged |
| Shared/demo library | Cards, task grid/kanban/gantt/form, contacts/messages/notes/profile widgets, form controls, photo uploader, panels | Reusable DevExtreme/demo-style components are present, but most are not routed business pages | Shared UI behavior; task/card state is primarily in-memory in inspected components; should not be assumed to represent production business functionality |

## Forms and dialogs

The popup directory contains user, user-level, employee, project, designation, timesheet and reset-password forms. Authentication and shared-library forms add login, create-account, password, OTP and profile flows. Most forms use DevExtreme editors/validators; some use Angular reactive forms. Dialog visibility is commonly controlled by component state and outputs rather than route navigation.

## Business rules and calculations found in code

- Timesheet rows require project/activity/user/date and hours/minutes; aggregate duration is converted to minutes and capped at 1,440 minutes per day.
- Timesheet edit behavior has an administrator exception and a same-day late cutoff check based on the current IST hour.
- Calendar treats Sundays, configured Saturdays, and holiday records as non-working/holiday conditions and rejects duplicate regular holidays.
- Password validation is policy-driven: minimum length, number, uppercase, lowercase, special character and whether validation is required.
- Menu privileges are read from runtime menu records (`CanAdd`, `CanEdit`, `CanDelete`), while several screens also perform their own admin checks.
- Reports calculate/display grid totals and export data while skipping group/footer summary rows in the shared report exporter.

## Verification limits

The backend is not in this repository, so response schemas, server-side validation, authorization enforcement, scheduled jobs, persistence semantics, and the complete runtime menu payload cannot be verified. Several service methods describe account/clinical-costing features without a corresponding route; these are recorded as functionality candidates, not confirmed reachable screens.
