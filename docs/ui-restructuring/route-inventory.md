# UI-01 route inventory

Source of truth inspected: [`app-routing.module.ts`](../../src/app/app-routing.module.ts). The app uses hash routing and two layout branches.

## Route table

| URL | Component | Layout / guard | Notes |
|---|---|---|---|
| `/` | redirect `auth/login` | none | Default entry |
| `/auth/login` | `LoginFormComponent` | unauthenticated, `AuthGuardService` | Guard is used to keep authenticated users away from auth pages |
| `/auth/reset-password` | `ResetPasswordFormComponent` | unauthenticated, guard | OTP/recovery form |
| `/auth/create-account` | `CreateAccountFormComponent` | unauthenticated, guard | Account creation |
| `/auth/change-password/:recoveryCode` | `ChangePasswordFormComponent` | unauthenticated, guard | Recovery-code parameter |
| `/auth/two-step-verification` | `TwoStepVerificationComponent` | unauthenticated, guard | MFA/OTP |
| `/auth/**` | redirect `login` | unauthenticated | Auth wildcard |
| `/security-policy` | `SecurityPolicyComponent` | shell, guard | System/security |
| `/configuration` | `ConfigurationComponent` | shell, guard | System/configuration |
| `/user-levels-Master` | `UserLevelMasterComponent` | shell, guard | Role/menu privilege master |
| `/timesheet` | `TimeSheetComponent` | shell, guard | Operational timesheet |
| `/user` | `UserComponent` | shell, guard | User master |
| `/facility-page` | `EmployeeMasterComponent` | shell, guard | Duplicate component mapping; semantic inconsistency requires verification |
| `/employee-master` | `EmployeeMasterComponent` | shell, guard | Workforce master and default admin landing |
| `/projects` | `ProjectsComponent` | shell, guard | Project master |
| `/designation` | `DesignationComponent` | shell, guard | Designation master |
| `/change-password` | `ChangePasswordComponent` | shell, **no guard** | Authentication/session boundary inconsistency |
| `/user-log` | `UserLogComponent` | shell, guard | Audit/user log |
| `/calendar` | `CalendarComponent` | shell, guard | Holidays/Saturday configuration |
| `/speciality` | redirect `projects` | shell | Legacy alias |
| `/clinician-profession` | redirect `timesheet` | shell | Legacy alias |
| `/clinician-category` | redirect `designation` | shell | Legacy alias |
| `/analytics-dashboard` | `AnalyticsDashboardComponent` | shell, guard | Home analytics |
| `/sign-in-form` | `AppSignInComponent` | shell, guard | Duplicate/legacy sign-in surface |
| `/sign-up-form` | `AppSignUpComponent` | shell, guard | Duplicate/legacy sign-up surface |
| `/reset-password-form` | `AppResetPasswordComponent` | shell, guard | Duplicate/legacy reset surface |
| `/about` | `AboutPageComponent` | shell, guard | About/customer/version |
| `/timesheet-summary` | `TimesheetSummaryComponent` | shell, guard | Report |
| `/attendance` | `AttendanceComponent` | shell, guard | Report |
| `/report-designer` | `ReportDesignerComponent` | shell, guard | DevExpress report designer |
| `/report-dashboard` | lazy `DashboardComponent` | shell, guard | `loadComponent` |
| `/report-viewer/:reportName` | lazy `ViewerComponent` | shell, guard | `loadComponent`, report name parameter |
| `/**` | redirect `employee-master` | shell | Default authenticated fallback; non-admin shell later navigates to timesheet |

## Navigation inventory

The side navigation reads `sidemenuItems` from `localStorage`, rewrites three legacy paths, makes report/system entries parents, injects Timesheet-Summary, Attendance, Security Policy, Configuration, Timesheet, User Log and Calendar if missing, and hides Reports/System for non-admins. Menu `GroupID` builds the tree. Therefore the complete production navigation cannot be enumerated without a real login response/menu payload.

The shell adds opened routes to tabs, uses a custom reuse strategy, logs page open/close events, and chooses `employee-master` for admins or `timesheet` for non-admins. This can override the route wildcard's `employee-master` fallback.

## Routing findings

- Guard policy is centralized but role/permission checks are mostly in components/menu code, not route data or a dedicated permission guard.
- `facility-page` and `employee-master` render the same component; whether this is a compatibility alias or defect is unverified.
- Three legacy aliases intentionally redirect to semantically different current pages.
- Auth pages have two naming sets (`auth/*` and shell `*-form` routes), suggesting duplicate/legacy entry points.
- Only two routes are lazy/standalone-style; the rest are eagerly imported through the root module.
- No explicit `canDeactivate`, resolver, route `data` permission metadata, or route-level feature boundaries were found.
