# UI-01 migration plan

## Principles

This plan is assessment-only and intentionally leaves current application behavior unchanged. Preserve existing files during transition, keep URL aliases, and use strangler-style feature boundaries with parity gates.

## Sequence

1. **Baseline and observability**: record current route/menu/API snapshots for admin and non-admin users; capture build, lint, test, export and session behaviors; obtain backend DTO/auth documentation.
2. **Core contracts**: introduce typed API envelope, session, menu and permission interfaces; wrap existing storage/interceptor behavior without changing values or token format.
3. **Shell and routes**: extract shell/navigation/reuse behavior behind adapters; split route definitions into feature route files while retaining the current URLs, guards, aliases and fallback semantics.
4. **Shared UI**: identify common DevExtreme grid/form/popup/export/notification patterns and add wrappers only where inputs/outputs are proven equivalent.
5. **Low-risk verticals**: migrate About, Configuration, Security Policy, Calendar and reference masters with route-level parity checks.
6. **Identity**: migrate employee, user and role masters together because they share popup forms, privileges and master-service calls.
7. **Timesheets**: migrate list/entry/edit as one vertical; lock down 24-hour totals, IST cutoff, admin scope and tab reuse with tests.
8. **Reports and analytics**: split report API clients and migrate summary, attendance, user log, dashboard, designer and viewer; verify exports and saved reports.
9. **Operations/accounts**: only migrate reachable pages after runtime menu/API confirmation; keep service methods intact until every consumer is mapped.
10. **Cleanup after adoption**: remove compatibility adapters only after usage telemetry, route scans, parity tests and owner sign-off prove no consumers remain. This is the only stage where deletion/renaming may be considered.

## Per-vertical acceptance checklist

- Existing URL and alias resolve to the same user-visible capability.
- Admin/non-admin menu visibility and default landing match baseline.
- Add/edit/delete privilege flags and server errors match baseline.
- Forms retain required, pattern, password, date and cross-row validations.
- Filters, summaries, date ranges, time-zone formatting and calculations match.
- PDF/XLSX output, file names and excluded summary rows match.
- API method/path/payload/headers and response flag handling are captured in contract tests.
- Tab open/close/reorder/reuse and inactivity/logout behavior match.
- A focused unit/component test and a browser smoke test exist before cutover.

## Rollback strategy

- Keep old components/routes and new feature adapters side by side behind a feature flag or route-provider switch.
- Roll back by switching route composition/menu mapping to the old component; do not roll back by deleting migrated files or resetting the worktree.
- Keep API clients backward-compatible and avoid database/schema changes in this UI migration.
- Preserve browser storage keys and token shapes until a separate, coordinated auth migration.
- On failed parity gates, freeze the vertical, restore the old route target, retain diagnostics, and fix forward in isolation.
- Roll back one vertical at a time; shell/core changes require a release-level rollback because they affect every route.

## Risks and unresolved questions

- What are the four intended business modules, and which confirmed screens belong to each?
- Which runtime menu records and backend roles exist beyond the `isAdmin` shortcut and `Can*` flags?
- Is `facility-page` a supported compatibility URL or an accidental duplicate of Employee Master?
- Which `DataService` account/clinical-costing methods have live UI consumers?
- What are the authoritative API DTOs, pagination/filter semantics, error codes and auth requirements?
- Is HTTP API transport acceptable in production, or is TLS termination/configuration external?
- Can CI provide a browser, network access for font inlining, and a backend test environment?
