# Angular architecture changes and migration guide

Reference application: Company Timesheet  
Architecture baseline: commit `be1fa97`, 30 November 2026  
Audience: developers and technical leads maintaining other Angular applications

We reorganized the application around business features, separated the application shell from reusable UI, and centralized authentication, runtime configuration, and HTTP interception. Feature routes now load their modules lazily. We also removed unused screens and corrected several dependency version mismatches.

Apply the same responsibility boundaries to other applications, while preserving their routes, API contracts, and user workflows. Folder names alone do not provide modularity: import direction, provider ownership, routing, and verification make the structure effective. Some cleanup remains in this reference application; the migration guidance below deliberately separates the implemented structure from the stronger target design.

## 1 Changes already implemented

| Area | Earlier organization | Implemented organization | Practical benefit |
| --- | --- | --- | --- |
| Business screens | Screens under broad page directories, including `MASTER PAGES`, with several component-specific modules | Master, operations, reports, and system feature modules own their related screens | Related UI and routing can be maintained together |
| Application shell | Layout responsibilities spread across components and shared navigation | A layouts module owns the header, side navigation, authenticated shell, single-card layout, and unauthenticated container | Shell changes have a clear owner |
| Shared UI | Reusable components distributed through the component library | A shared module declares and exports common UI and authentication components | Consumers use a defined Angular module surface |
| Routing | Root routing imported business screens directly | Root routing selects shells and lazy feature modules; feature routing modules own business routes | Business routes can be loaded separately and evolve locally |
| Application infrastructure | Authentication, configuration, and interceptor services under the general services area; root module wired infrastructure directly | Core owns authentication, guards, configuration, HTTP interception, and bootstrap initialization | Infrastructure registration and lifecycle are easier to inspect |
| Navigation | Extensive menu transformation inside the navigation component | NavigationMenuService builds navigation data; the layout component renders and interacts with it | Menu rules can be tested independently of the widget |
| Legacy screens | Template/demo cards, old pages, duplicate auth pages, and a report designer/viewer remained | Multiple unused screen groups and their references were removed | Less source to maintain and fewer obsolete integration points |
| Dependencies | Mixed Angular ecosystem versions and inconsistent DevExpress versions | CDK and Angular ESLint aligned to Angular 18; DevExpress runtime packages aligned to 24.2.17; Zone.js and TypeScript ESLint adjusted | More consistent dependency resolution |

### Change history

The implementation was delivered across these commits:

- `d128621` introduced the main feature and layout restructuring.
- `18f4af6` removed unused components and consolidated shared UI.
- `2c52097` continued obsolete-page cleanup, including the report designer/viewer.
- `e9bc811` introduced core infrastructure, lazy feature routing, navigation extraction, authentication tests, and dependency alignment.
- `be1fa97` removed unused imports, the remaining report-designer module reference, global reporting CSS imports, and the Gantt stylesheet entry.

Removal of a source import does not mean its package has been uninstalled. The reporting packages still appear in [package.json](../package.json), even though [ReportsModule](../src/app/features/reports/reports.module.ts) no longer imports the report designer.

## 2 Current application structure

The main implemented organization is:

```text
src/app/
  app.module.ts                 Root composition and bootstrap
  app-routing.module.ts         Shell routes and lazy feature loading
  core/
    auth/                       Authentication service and route guard
    config/                     Runtime configuration loader
    http/                       Authentication interceptor
    core.module.ts              Infrastructure providers and initializer
  layouts/
    app-header/
    navigation/                 Menu transformation service
    side-navigation-menu/
    side-nav-outer-toolbar/
    single-card/
    unauthenticated-content/
    layout.module.ts
  features/
    master/                     Employee, project, designation
    operations/                 Timesheet, calendar, user log
    reports/                    Attendance and timesheet summary
    system/                     Security policy and configuration
  shared/
    library/                    Common UI and current auth forms
    utils/                      Form popup and textbox wrappers
    shared.module.ts
  services/                     Remaining application services
  components/                   Remaining library components
  pipes/
  types/
```

The remaining services and component directories are not automatically defects. Their contents should be classified by responsibility and actual usage before moving or deleting them.

### Responsibilities and ownership

| Layer | Owns | Rule for another application |
| --- | --- | --- |
| Root | Bootstrap, root routes, top-level provider composition | Keep business implementations out of the root module |
| Core | Session lifecycle, configuration, request policies | Register application-wide infrastructure once |
| Layouts | Header, navigation, shell, content containers | Render the application frame; keep business workflows elsewhere |
| Features | Domain screens, feature routes, feature-specific forms and services | Name features for the receiving application's business domains |
| Shared | Reusable presentation components, directives, pipes | Prefer inputs and outputs; avoid dependencies on feature implementations |
| Cross-feature data access | API clients or contracts consumed by several domains | Introduce a clear owner instead of forcing them into a generic UI module |

The last row is a recommended refinement. The reference application still has several API services in the general services directory and a broad master service consumed outside its feature.

## 3 How the architecture works

### Root composition and lazy routing

[AppModule](../src/app/app.module.ts) imports SharedModule, BrowserModule, LayoutsModule, AppRoutingModule, HttpClientModule, and CoreModule. It does not eagerly import the four business feature modules.

[AppRoutingModule](../src/app/app-routing.module.ts) defines an unauthenticated shell under `auth` and an authenticated application shell with lazy feature children. The current implementation keeps the existing flat URLs by giving the lazy boundaries empty paths. Hash routing remains enabled.

Each feature owns its route configuration through `RouterModule.forChild`:

| Feature | Current routes | Implementation |
| --- | --- | --- |
| Master | `employee-master`, `projects`, `designation`, legacy alias `facility-page` | [Master routes](../src/app/features/master/master-routing.module.ts) |
| Operations | `timesheet`, `user-log`, `calendar` | [Operations routes](../src/app/features/operations/operations-routing.module.ts) |
| Reports | `timesheet-summary`, `attendance` | [Report routes](../src/app/features/reports/reports-routing.module.ts) |
| System | `security-policy`, `configuration` | [System routes](../src/app/features/system/system-routing.module.ts) |

Feature screens use the authentication guard. A guard controls navigation; server endpoints must independently enforce authorization.

For an existing application, preserve public URLs initially. Empty-path lazy modules preserve URLs but can cause the router to load earlier modules while searching for a matching route. For a new route design, explicit prefixes such as `orders` or `inventory` make ownership clearer. Changing prefixes requires updates to bookmarks, menu data, redirects, and integrations.

### Core infrastructure and startup

[CoreModule](../src/app/core/core.module.ts) registers the authentication interceptor and an `APP_INITIALIZER` that awaits configuration loading. Its constructor rejects a second import through a parent injector. Import CoreModule only from the root application module.

The startup sequence is:

```text
Initialize DevExtreme theme
  -> Bootstrap AppModule
  -> Run the core configuration initializer
  -> Load and validate runtime configuration
  -> Complete startup and render the routed application
```

[ConfigService](../src/app/core/config/config.service.ts) first accepts an injected `window.__env` value. Otherwise it loads the development or production configuration asset according to the environment flag. It validates API_BASE_URL and fails loading when required configuration is invalid. Services read the URL through a getter instead of maintaining separate hard-coded endpoints.

When applying this pattern elsewhere, adapt the deployment path deliberately. The current loader requests `/assets/...` from the origin root, which needs adjustment or matching host configuration for a subdirectory deployment. Runtime browser configuration is public; it must not contain server secrets.

### Authentication and HTTP handling

[AuthService](../src/app/core/auth/auth.service.ts) owns storage and clearing of the established session keys, user mapping, menu state, login calls, MFA calls, and logout cleanup. It checks JWT expiry when an expiry can be decoded. That check is a client usability measure, not token signature verification; opaque or undecodable expiry values are not a substitute for server validation.

[AuthInterceptor](../src/app/core/http/auth.interceptor.ts) attaches the session bearer token to requests matching the configured API origin, preserves explicit Authorization headers for temporary-token flows, handles authentication/permission errors, and tracks outstanding requests for inactivity behavior. The present URL check compares origins, not an API path prefix. Its error handler also needs review if another application calls external services that can return 401 responses.

[AuthGuardService](../src/app/core/auth/auth.guard.ts) allows the public login, reset-password, and create-account routes and redirects unauthenticated protected navigation to login.

Reuse the separation of responsibilities. Adapt endpoint URLs, token formats, temporary-token behavior, storage keys, and permission rules to the receiving application. Do not copy the timesheet authentication contract unchanged.

### Layout and navigation

[LayoutsModule](../src/app/layouts/layout.module.ts) owns shell components. [NavigationMenuService](../src/app/layouts/navigation/navigation-menu.service.ts) parses stored menu data, maps legacy routes, and constructs groups and entries used by the navigation component.

The extraction is reusable; the mappings are application-specific. For example, converting `speciality` into `projects` belongs to this application's compatibility layer. Another application should define its own route-to-menu mapping and test missing, malformed, duplicate, and restricted menu entries.

### Shared UI and feature declarations

[SharedModule](../src/app/shared/shared.module.ts) consolidates reusable UI declarations and exports. Feature modules declare their screens and import the Angular and DevExtreme modules required by those screens. A component should have one NgModule declaration owner.

The current shared module also contains authentication screens and HTTP providers. Some authentication components import MasterReportService. This is an intermediate design: shared presentation is not yet fully independent of business features. For the reusable target, keep HTTP providers at the root and consider a dedicated auth UI feature backed by core or account API services.

## 4 Recommended structure for another application

Use the following as a target, adapting domain names to the product. These illustrative directories are a proposal, not a claim that they already exist in this repository.

```text
src/app/
  core/
    auth/
    config/
    http/
  layouts/
    application-shell/
    public-shell/
    navigation/
  shared/
    components/
    directives/
    pipes/
  data-access/                  Only genuinely cross-feature API clients
  features/
    auth/                       Login and account recovery UI
    orders/
      pages/
      components/
      services/
      models/
      orders.module.ts
      orders-routing.module.ts
    inventory/
    reports/
  app.module.ts
  app-routing.module.ts
```

Small features do not need every subdirectory. Keep one-off components and services with their feature. Promote a component to shared only when its contract is reusable and it has no hidden domain dependency. Do not create a new directory solely to match this outline.

### Dependency rules

1. Root composes core and layouts, and lazy-loads features.
2. Core must not depend on feature screens or layout implementations. Extract shared infrastructure contracts where necessary.
3. Layouts may depend on shared UI and core services, but should not import feature modules to construct menus.
4. Features may depend on shared UI, core contracts, and explicitly shared data-access contracts.
5. Shared presentation must not import a feature implementation or configure application-wide HTTP providers.
6. Feature-to-feature communication should use an intentional service contract or event boundary, not imports of each other's page components.
7. Barrel exports should expose deliberate public APIs. Do not export every feature through a root barrel that eager code imports.

For applications already using standalone components, preserve these responsibilities through route-level lazy loading and root providers. Converting such an application to NgModules solely to match this repository is unnecessary.

### Example feature boundary

The following NgModule-oriented example illustrates a new application's proposed route ownership. It is not a replacement for the current routes.

```typescript
// Root routes inside the application shell
const routes: Routes = [
  {
    path: 'orders',
    loadChildren: () => import('./features/orders/orders.module')
      .then(m => m.OrdersModule),
  },
];

// Orders feature routes
const orderRoutes: Routes = [
  {
    path: '',
    component: OrdersPageComponent,
    canActivate: [AuthGuardService],
  },
];

@NgModule({
  imports: [RouterModule.forChild(orderRoutes)],
  exports: [RouterModule],
})
export class OrdersRoutingModule {}

@NgModule({
  declarations: [OrdersPageComponent, OrderEditorComponent],
  imports: [CommonModule, SharedModule, OrdersRoutingModule],
})
export class OrdersModule {}
```

Add the feature's required form and widget modules explicitly. Do not add OrdersModule to root imports as well as lazy loading it. Export feature components only when an actual consumer requires them.

## 5 Migration sequence

### Step 1 Record the baseline

Create an inventory of routes, route guards, menus, component declarations, providers, API clients, environment handling, and third-party assets. Record current build, lint, and test results and production chunk sizes. Identify links or API contracts that must remain compatible.

Deliverable: a route compatibility list and dependency map. Retain a working release or commit as the rollback point.

### Step 2 Define ownership before moving files

Group screens by business capability. Assign shell components to layouts, application-wide infrastructure to core, and reusable presentation to shared. Identify services that span multiple domains and split their responsibilities or give them a deliberate cross-feature owner.

Deliverable: a short ownership table agreed by the maintainers. Do not use a generic services directory as the automatic destination for every extracted class.

### Step 3 Centralize runtime configuration

Create a configuration service with a validated contract and initialize it before application startup completes. Migrate API clients to read it. Preserve the receiving application's URL joining conventions and deployment base. Confirm invalid or unavailable configuration produces an understandable startup failure.

Deliverable: one configuration loading path and no competing per-service base URL constants.

### Step 4 Centralize session and request policies

Give one service responsibility for session lifecycle. Register HTTP infrastructure once at root. Preserve temporary Authorization headers and define exactly which API origins and paths may receive the session token. Keep permission enforcement on the backend.

Deliverable: tests for login restoration, logout success/failure cleanup, expired tokens, missing tokens, public routes, protected routes, external requests, and explicit temporary-token headers.

### Step 5 Extract the shell and shared presentation

Move header, navigation, and content-container components into a layouts boundary. Extract menu transformation from UI event handling. Consolidate reusable controls into shared, keeping their public inputs and outputs stable.

Deliverable: a working application shell and a shared module with no feature imports or global service providers. Move authentication UI to its own feature when it requires business/account APIs.

### Step 6 Migrate one business feature

Move its components with their templates and styles. Replace old component modules only where the new feature module now owns declarations. Repair relative imports, stylesheet paths, template references, and tests. Add a feature routing module and replace the root's direct component routes with a lazy boundary.

Deliverable: one feature that passes its workflows and preserves its URLs. Inspect network loading to verify the lazy boundary before repeating for other features.

### Step 7 Remove obsolete references and isolate heavy dependencies

Search class names, selectors, routes, dynamic imports, styles, scripts, and assets before deleting code. Remove stale barrel exports and NgModule entries. Investigate package dependencies and peer requirements before uninstalling a package.

Separate API fetching from Excel/PDF export code. Where appropriate, load export libraries on demand. Remove unused global CSS independently of package removal. Keep application-specific fonts, theme requirements, and vendor licensing intact.

Deliverable: reviewed removals with workflow checks and before/after production measurements. Fewer source files alone do not establish a smaller bundle.

### Step 8 Establish release gates

Align package versions with the receiving application's Angular version and vendor compatibility requirements. Commit the lockfile and use reproducible installation in CI. Introduce import-boundary lint rules, appropriate type checks, and realistic bundle budgets.

Deliverable: a CI result and a deployment smoke test under the actual hosting path. Keep framework upgrades and major dependency replacements separate from the first structural migration when possible.

## 6 Reference application improvements still pending

These items should not be copied into the next application as settled architecture.

| Priority | Current limitation | Recommended action |
| --- | --- | --- |
| High | SharedModule imports HttpClientModule and also provides HttpClient; root configures HTTP too | Establish a single root HTTP configuration and verify interceptors from lazy screens |
| High | Shared auth components and operations depend on the broad master API service | Extract account, employee/project, and timesheet contracts with clear owners |
| High | Build uses a relative base href while runtime config uses root-relative asset URLs | Standardize hosting/base-path behavior and test deployment under a subdirectory |
| Medium | Export service statically imports ExcelJS and jsPDF | Split data fetching from export implementation and evaluate on-demand imports |
| Medium | Reporting and other potentially unused packages remain declared after UI cleanup | Verify package reachability and peer dependencies, then remove unnecessary declarations |
| Medium | Initial bundle budgets remain 15 MB warning and 20 MB error | Establish a current build baseline and tighten budgets to an agreed performance target |
| Medium | Both themes and multiple icon/style libraries are global | Measure their usage and avoid loading unnecessary styles/fonts |
| Medium | RxJS is directly imported but not directly declared in package dependencies | Declare direct runtime dependencies explicitly |
| Medium | Floating CLI/tooling declarations and an older themebuilder remain | Pin compatible tooling if needed, or remove unused development tools |
| Medium | TypeScript strict mode and architecture lint boundaries are not established | Adopt checks incrementally, addressing failures rather than suppressing them broadly |
| Medium | Some remaining components and services are unreachable from application entry points | Confirm intended use before removing or archiving them |

Relevant implementation: [SharedModule](../src/app/shared/shared.module.ts), [master API service](../src/app/features/master/master-report.service.ts), [export service](../src/app/services/Report-data.service.ts), [build configuration](../angular.json), [package declarations](../package.json), [TypeScript configuration](../tsconfig.json), and [lint configuration](../.eslintrc.js).

## 7 Verification checklist for each application

Use this checklist as the acceptance criteria for a migration pull request.

- [ ] Existing URLs, redirects, route aliases, and bookmarked deep links behave as agreed.
- [ ] Every business route has an explicit feature owner and the required guard.
- [ ] Root imports do not eagerly pull in modules intended to be lazy.
- [ ] Each NgModule component is declared once; obsolete component modules are removed.
- [ ] Shared UI does not import feature implementations or register HTTP infrastructure.
- [ ] Core has a single intended provider lifecycle and no duplicate import path.
- [ ] Missing, malformed, injected, development, and production configuration paths are exercised.
- [ ] Login, refresh/restoration, expiry, logout, MFA, and password flows retain their API contracts.
- [ ] API tokens are withheld from unrelated services and explicit temporary headers are preserved.
- [ ] Concurrent requests do not reset the inactivity/request-busy state too early.
- [ ] Menu labels, legacy mappings, restricted entries, and empty/malformed menu data are tested.
- [ ] Report viewing, Excel/PDF export, forms, and shared dialogs still work.
- [ ] Removed dependencies have no remaining source, template, style, script, asset, or peer requirement.
- [ ] Production build, lint, and relevant tests pass; pre-existing failures are recorded separately.
- [ ] Initial and lazy chunk sizes are recorded and approved against budgets.
- [ ] Deployment is checked at the intended base path, including a direct refresh of a feature URL.

The reference repository includes [authentication service tests](../src/app/core/auth/auth.service.spec.ts), [guard tests](../src/app/core/auth/auth.guard.spec.ts), and [interceptor tests](../src/app/core/http/auth.interceptor.spec.ts). Their existence provides examples of intended contracts; run them in the receiving application after adapting behavior and fixtures.

## 8 Adoption decisions to record

Before starting another application, fill in the following decisions in its migration pull request:

| Decision | Record for the receiving application |
| --- | --- |
| Domain boundaries | Which business capabilities own screens and API clients |
| Angular approach | Existing NgModule or standalone pattern to retain |
| URL compatibility | Preserved routes, aliases, and any approved prefix changes |
| Hosting | Origin, base path, runtime config delivery, and refresh behavior |
| Authentication | Token format, storage policy, temporary-token flows, logout contract |
| Shared UI | Components worth reusing and their inputs/outputs |
| Reports | Required viewer/designer/export features and their loading strategy |
| Packages | Supported versions, direct dependencies, lockfile policy, licensed assets |
| Verification | Required workflows, tests, performance budgets, and rollback point |

Reuse the architecture and migration process across applications. Share actual code through a versioned library only after its contracts are stable and genuinely common; keep domain workflows, menus, environment values, and backend payloads owned by each application.
