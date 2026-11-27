# Target feature-based architecture

The target is a gradual boundary improvement that preserves URLs, runtime behavior and API contracts. Do not begin by deleting or renaming the current files.

```text
src/app/
  core/                 # app config, HTTP/auth interceptor, session, permissions, error handling
  app-shell/            # authenticated/unauthenticated layouts, navigation, tabs, route reuse
  shared/
    ui/                 # typed DevExtreme wrappers and common dialogs/grid/export primitives
    forms/              # validation/policy/form adapters
    models/             # API envelopes, paging, permission/menu types
    utils/
  features/
    auth/               # login, create account, recovery, MFA, password policy
    identity/           # users, employees, roles, facility assignments
    reference-data/     # projects, designations and verified legacy aliases
    timesheets/         # entry/edit, timesheet list and calculations
    calendar/           # holidays and Saturday configuration
    reports/            # timesheet summary, attendance, user log and report APIs
    analytics/          # dashboard and chart data
    reporting-workbench/# designer/dashboard/viewer/saved reports
    operations/         # imports, sync, processing, downloads, clinical costing
    accounts/           # account head/group and ledger operations when reachable UI is confirmed
    system-admin/       # configuration and security policy
  app.routes.ts         # route composition with feature route files
```

## Boundary rules

- Feature components own presentation and feature orchestration; API clients are split by bounded context and expose typed DTOs.
- `core` owns one auth/session/permission source. Components do not read browser storage directly.
- `shared` contains no business policy and no feature-specific endpoint calls.
- Route metadata declares feature/permission requirements; a permission guard and menu builder consume the same typed model.
- Export behavior is a shared adapter with feature-specific column/file configuration.
- Form validation separates shared password/phone/date rules from feature-specific rules.
- Route URLs remain compatible during migration; new feature route files are composed into the existing root route table first.

## Existing-to-target map

| Current location | Target location |
|---|---|
| `services/auth.service.ts`, auth forms, two-step verification | `core/auth` + `features/auth` |
| `services/auth.interceptor.ts`, `config.service.ts`, `inactivity.service.ts` | `core/http`, `core/config`, `core/session` |
| shell layouts, side navigation, reuse strategy, screen/theme services | `app-shell` + `core/session` |
| `MASTER PAGES/user`, employee, user-role + related popups | `features/identity` |
| projects, designation + popup forms | `features/reference-data` |
| time-sheet + timesheet popups | `features/timesheets` |
| calendar + holiday service | `features/calendar` |
| report pages, report-data/report-engine services | `features/reports` and `features/reporting-workbench` |
| analytics dashboard, dashboard/viewer | `features/analytics` and `features/reporting-workbench` |
| system pages/system service | `features/system-admin` |
| DataService facility/import/costing/account methods | split into `operations` and `accounts` clients |
| components/library and utils | classify into `shared/ui`, `shared/forms`, `app-shell`, or feature-local; retain uncertain widgets until verified |
