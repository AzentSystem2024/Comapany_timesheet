# UI-05 Performance and Code Optimization

## Baseline

The baseline was taken from the existing Angular 18 application before replacing the root business-module imports. The development build emitted an initial raw bundle of approximately **38.36 MB** and loaded business page modules through `AppModule`.

The production build was attempted, but the optimizer did not finish within the available validation window and did not emit a usable `dist` measurement. Production-size claims are therefore not made here.

## Implemented optimizations

- Master, Operations, System, Reports and Home/Analytics now load through lazy feature NgModules.
- Legacy URLs redirect to the new grouped routes, preserving bookmarks and permission checks.
- Existing page modules, dialogs, API services and business calculations were reused unchanged.
- Report Designer was split from the normal Reports feature and is loaded only when `/reports/designer` is opened.
- Report Viewer and Report Dashboard remain independently lazy-loaded.
- Typed business contracts were added under `src/app/core/models/business.model.ts` without changing API payloads.
- The existing session and authorization adapters remain the central infrastructure; no feature permission semantics were changed.

## Measured result

| Measurement | Before | After |
| --- | ---: | ---: |
| Initial raw bundle | 38.36 MB | 19.52 MB |
| Initial main bundle | 3.65 MB | 933.02 KB |
| Normal Reports feature chunk | redirect-only | 103.03 KB |
| Report Designer chunk | part of root/Reports graph | 10.50 MB + 3.77 MB dependency chunk |
| Master feature chunk | root-loaded | 257.62 KB |
| Operations feature chunk | root-loaded | 454.63 KB |
| System feature chunk | root-loaded | 730.66 KB |

The initial raw bundle reduction is approximately **49.1%**. The result is measured from Angular CLI build output; it is not a claim about network-compressed transfer size.

## Validation

- Development build: passed after lazy-module changes.
- Direct unauthenticated navigation to `/master/projects`: redirected to `/auth/login`.
- Feature and routing diagnostics: no errors reported.
- ChromeHeadless unit tests: blocked by the environment's GPU/process startup failure.
- Existing lint baseline remains unresolved in legacy components: 42 errors and 1 warning.

## Remaining work and risks

- `DataService` and `MasterReportService` still contain mixed legacy endpoint groups. Their complete split requires endpoint-by-endpoint ownership verification against backend behavior and authenticated regression tests.
- Many legacy components still access browser storage directly. The centralized session service exists, but replacing every access safely requires feature-level regression coverage.
- DevExpress/ACE/jQuery CommonJS optimization warnings remain because those integrations are still required.
- Runtime API duplication, grid server-side pagination behavior and report load timings could not be measured without a working authenticated backend session.
