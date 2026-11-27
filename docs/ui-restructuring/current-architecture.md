# Current architecture assessment

## Angular structure

The application bootstraps `AppModule`, which imports a large collection of page and popup NgModules. Angular 18 packages are installed, but the dominant pattern is classic `@NgModule` declarations. `DashboardComponent` and `ViewerComponent` are the notable standalone/lazy route exceptions. Components frequently define a companion NgModule in the same file. There is no feature-level lazy module boundary.

The root module wires `HttpClientModule`, DevExtreme/reporting modules, reactive forms, the shell, route reuse strategy, auth interceptor, runtime `ConfigService` initializer, and most business page modules. This makes the root module a high coupling point.

## Runtime layers

- `app-routing.module.ts`: one central route list, two layout branches, shared auth guard, hash routing and wildcard redirects.
- `layouts`: authenticated side-nav shell and unauthenticated/single-card shells.
- `pages`: folders named by UI history (`MASTER PAGES`, `POP-UP_PAGES`, `REPORT PAGES`, etc.), not by business capability.
- `components/library` and `components/utils`: shared controls mixed with demo/task/contact widgets and auth forms.
- `services`: cross-cutting auth/config/theme/screen/inactivity plus broad data/report/master services.
- `types`: a small set of domain types; most API/component models are inline `any` shapes.

## Authentication and authorization

`AuthGuardService` and `AuthInterceptor` are the main cross-cutting hooks. Login stores server data and menu definitions in browser storage. `SideNavigationMenuComponent` filters menu items based on `isAdmin`; screens additionally check admin status or menu privileges. `DataService.getMenuPrevilages` exposes `CanAdd`, `CanEdit`, and `CanDelete`. There is no typed permission model, route data permission contract, or dedicated role guard visible.

## DevExtreme and reusable patterns

Observed patterns include DataGrid CRUD with popup/form editing, filter rows/header filters/search, `DxValidator`/validation groups, SelectBox/DateBox/NumberBox/FileUploader, Popup, TreeView navigation, Drawer/Sortable tab shell, charts, PDF/XLSX grid export, load panels and notifications/confirm dialogs. These should become shared primitives only after inputs/outputs and accessibility behavior are documented.

## Duplication and hotspots

- `DataService` is a broad integration service spanning dashboard, facility operations, downloads, email scheduling, accounts and costing.
- `MasterReportService` is 1,574 lines and spans roles, facilities, reference masters, clinicians, denials, CPT and employee/user operations.
- `app-routing.module.ts` has duplicate/legacy auth routes, aliases, an unguarded change-password route, and the same component under two route names.
- Login/reset/change-password/password-policy logic is repeated across auth and popup components.
- Business screens repeat grid/export/notify/privilege patterns.
- `any`, inline request objects, localStorage reads and direct `HttpClient` calls are prevalent.
- Custom tab reuse plus shell navigation can cause stale component state and makes route ownership implicit.

## Build and test health baseline

- `npm.cmd run lint`: fails with 42 errors and one warning, primarily member-ordering in existing components and one native output name.
- `npm.cmd test -- --watch=false --browsers=ChromeHeadless`: Angular test bundle generation completes, but ChromeHeadless cannot start in the environment because of Chrome/GPU process errors; no test result was established.
- `npm.cmd run build`: browser bundles and asset copy complete, but index generation fails while inlining Google Fonts because network retrieval is unavailable.
- Only one focused unit spec was found (`viewer.component.spec.ts`); the legacy e2e spec expects the Angular welcome message and is not evidence of production behavior.

These are baseline observations, not changes made by this assessment.

## Implemented restructuring update

The current application now has lazy feature NgModule boundaries under `src/app/features` for Master, Operations, System, Reports and Home/Analytics. The root module no longer imports the major business page modules. Legacy page modules remain the implementation source inside those feature boundaries until authenticated regression coverage supports deeper physical relocation.

`src/app/core` provides the session adapter, centralized authorization service, guards, navigation metadata and typed permission/business models. `src/app/shared` and `src/app/components/ui` provide the reusable shell and presentation foundation.

The production build disables external font inlining to avoid network-dependent release builds. See [performance-optimization.md](./performance-optimization.md) and [release-readiness.md](./release-readiness.md) for current measurements and verification limits.
