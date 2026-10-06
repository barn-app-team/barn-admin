# Backend issues observed during admin API integration

Backend files were not modified. The findings below reflect `barn-api` commit `80bfdc5`.

## Unassigned administrators receive full access

`AppServiceProvider` grants every permission to an admin with no assigned roles and no direct permissions. This means a newly created or accidentally unassigned administrator can access all platform management endpoints.

Suggested backend follow-up: default unassigned administrators to no privileges. If legacy accounts need temporary compatibility, migrate them to an explicit role instead of using a permanent authorization bypass.

## System configuration responses are inconsistent

The system configuration list, create, update, and delete endpoints return raw JSON, while the show endpoint uses the platform response envelope. A missing config from the show endpoint also returns HTTP 200 with an error payload.

Suggested backend follow-up: use the same success/error envelope as the rest of the platform API and return HTTP 404 when a configuration does not exist.

## Email invitation workflow is still unavailable

Team administrators are created directly through `/api/v1/platform/admins`. The platform API does not expose invitation acceptance or resend endpoints.

Suggested backend follow-up: add invitation endpoints only if the product requires email-based onboarding instead of direct account creation.
