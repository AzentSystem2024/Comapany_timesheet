# Company Timesheet Angular Application

Angular 18 application for timesheets, master data, administration, operations and reporting. The application preserves the existing DevExtreme and DevExpress Reporting integrations and hash-based legacy URLs.

## Development

Run `npm.cmd start` or `node_modules/.bin/ng.cmd serve --configuration development`, then open `http://localhost:4200/`.

## Build

Run `npm.cmd run production` for the release build. Output is written to `build/`.

Production font inlining is disabled because external Google Font retrieval must not make builds dependent on network access. Existing font references remain in the application.

## Testing

Run `npm.cmd test -- --watch=false --browsers=ChromeHeadless`. A functioning ChromeHeadless environment is required. No end-to-end test runner is currently configured; authenticated regression testing requires a test backend/session.

Run `npm.cmd run lint` for static analysis.

## Architecture

- `src/app/core`: session, permissions, route guards, configuration and typed models.
- `src/app/shared`: reusable UI, forms, grids, dialogs, directives and pipes.
- `src/app/shared/ui`: application shell and reusable presentation components.
- `src/app/features`: lazy Master, System, Operations, Reports, Analytics, Auth and Profile boundaries.
- `src/app/services`: compatibility-preserved application services consumed by feature modules while service ownership is migrated into Core and feature data-access folders.

Grouped routes are `/master/*`, `/system/*`, `/operations/*` and `/reports/*`. Legacy URLs such as `/employee-master`, `/timesheet`, `/user`, `/report-viewer/:reportName` and `/report-designer` redirect to grouped equivalents.

See [current architecture](docs/ui-restructuring/current-architecture.md), [target architecture](docs/ui-restructuring/target-architecture.md), [feature parity matrix](docs/ui-restructuring/feature-parity-matrix.md), [performance record](docs/ui-restructuring/performance-optimization.md) and [release readiness](docs/ui-restructuring/release-readiness.md).

## Rollback

Record the deployed commit and build artifact. To roll back, redeploy the prior artifact/commit. Keep compatibility redirects and legacy implementation files until authenticated bookmark and report-viewer regression checks pass.
