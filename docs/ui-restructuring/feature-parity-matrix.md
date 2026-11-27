# UI-01 feature parity matrix

Status means: **verified** in source, **partial** when source shows a capability but its reachable/runtime scope is incomplete, and **unverified** when backend or runtime data is required.

| Existing capability | Current evidence | Target feature slice | Parity status / acceptance evidence |
|---|---|---|---|
| Login, recovery, forced password change | Auth components, `AuthService`, route guard | `features/auth` | Verified: same routes, token/session state, policy validation, OTP paths and redirects |
| Employee/user/role masters | Master pages, popup forms, master service | `features/identity` | Verified: list + create/edit/delete paths; verify facility assignments and all role flags against API |
| Projects/designations and legacy aliases | Master pages + redirects | `features/reference-data` | Verified: project/designation CRUD; preserve alias redirects until usage is measured |
| Timesheet entry/edit and totals | Timesheet page/forms | `features/timesheets` | Verified: validation, 24-hour cap, admin/cutoff behavior, totals; add regression tests before migration |
| Calendar/holidays/Saturday policy | Calendar + `HolidayService` | `features/calendar` | Verified in client; confirm recurrence/time-zone semantics with backend |
| Timesheet summary/attendance/user log | Report pages + `ReportService`/direct calls | `features/reports` | Verified routes and filters; verify report response shapes and access rules |
| Analytics dashboard | Analytics component + dashboard endpoint | `features/analytics` | Verified client chart/export; data completeness depends on API |
| Report designer/dashboard/viewer | Report designer and lazy report components | `features/reporting-workbench` | Partial: route/component present; report catalog and server designer contract unverified |
| Clinical costing/import/sync/download | `DataService`, report services, runtime operations menu | `features/operations` | Partial: endpoint clients verified, all reachable screens not present in route table |
| Accounts/ledger | `DataService` account methods | `features/accounts` | Partial: service API verified; UI route/page not found |
| Security policy/configuration | System pages/services | `features/system-admin` | Verified client controls; backend persistence/permission behavior unverified |
| Navigation/tabs/reuse/session timeout | shell, side menu, reuse/inactivity services | `app-shell` + `core/auth` | Verified; preserve runtime menu injection and tab semantics during migration |
| Shared DevExtreme controls/cards | `components/library`, `components/utils` | `shared/ui` and `shared/forms` | Verified as reusable code; business relevance of task/contact demo widgets must be validated before moving |
| Imports, exports, saved reports | import references, shared exporter, report engine | owning feature + `shared/export` | Partial: client export verified; import payloads and saved-report lifecycle need integration tests |

## Required parity gates

For each slice, compare route reachability, menu visibility for admin/non-admin, add/edit/delete flags, validation messages, API request payloads, grid filters/sorts/summaries, export file names/formats, tab reuse behavior, and session timeout behavior. A migration is not complete when only the component renders.
