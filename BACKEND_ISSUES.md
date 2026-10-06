# Backend issues observed during admin API integration

Backend files were not modified. These findings are based on source inspection; Laravel could not be run locally because PHP and Composer are unavailable.

## Dashboard month grouping fails on MySQL

`barn-api/app/Http/Controllers/Api/Admin/DashboardController.php` uses `strftime('%m', created_at)` in all three monthly chart queries. This is SQLite-specific, while `barn-api/.env.example` selects MySQL. On MySQL the dashboard endpoint is expected to fail instead of returning metrics and chart data.

Suggested backend follow-up: use month grouping appropriate to the active database driver and normalize month keys before filling missing months. Verify `/api/v1/platform/dashboard` against the deployed database.

## Total user count excludes inactive users

Dashboard `metrics.users.total` and user statistics `total_users` use `User::count()`, which excludes soft-deleted users. The inactive count uses `onlyTrashed()`. Consequently, total equals active rather than active plus inactive.

Suggested backend follow-up: clarify whether total means all registered users; if so, use a count that includes soft-deleted users.

## Deleted users cannot be opened through the detail endpoint

The user list supports `status=deleted` and `status=all`, but `AdminUserController::show()` uses `findOrFail()` without `withTrashed()`. Listed deleted users cannot be retrieved by the detail endpoint. The frontend displays a restore action for these users instead of a details link.

Suggested backend follow-up: decide whether admins should be able to inspect deactivated accounts and, if appropriate, make their details retrievable.

## Platform permissions are not enforced on platform routes

`barn-api/routes/platform.php` uses `auth:admin` but does not apply role or permission middleware. The inspected platform controllers do not perform permission authorization checks either. Roles and permissions are returned to the frontend, but authenticated admins can access these routes regardless of their assigned permissions.

Suggested backend follow-up: enforce permissions on the server for management endpoints and mutations. Frontend visibility alone cannot enforce access control.

## Existing UI features have no platform API endpoints

The platform API exposes no maintenance-mode controls, global app settings, or email invitation acceptance/resend workflow. The frontend now edits the authenticated admin profile/password and creates team admins directly using `/api/v1/platform/admins`.

Suggested backend follow-up: add these endpoints only if those product workflows are required.
