# Barn admin dashboard

The dashboard uses the Laravel platform admin API in `../barn-api`.

## Development

```sh
pnpm install
pnpm dev
```

Start the API on `http://localhost:8000`. Vite proxies `/api` to that server by default, so no frontend environment file is required for local development.

To connect directly to another API server, copy `.env.example` to `.env.local` and set `VITE_API_BASE_URL` to the **server origin** (for example `https://api.example.com`), without `/api/v1` or `/platform`. Restart Vite after changing it. For a direct browser connection, set the API's `FRONTEND_URL` to the dashboard origin so Laravel permits CORS. For a production build with no base URL, the dashboard host must proxy `/api` to Laravel.

```sh
pnpm build
pnpm preview
```

Before committing frontend changes, run the complete static check and dependency audit:

```sh
pnpm check
pnpm audit
```

Prettier and its Tailwind plugin are configured in the repository. `pnpm format` formats supported files and sorts Tailwind utility classes; `pnpm format:check` verifies formatting without changing files. ESLint uses type-aware TypeScript rules through its flat configuration.

## API integration

- Login, logout and profile: `/api/v1/platform/login`, `/logout`, `/profile`.
- Dashboard metrics and monthly chart: `/api/v1/platform/dashboard`.
- Users, barns, transactions and payouts: `/api/v1/platform/management/*`, using server search, filters and pagination.
- Roles and grouped permissions: `/api/v1/platform/roles`, `/permissions`; role permissions are assigned through a separate POST request.
- Team members use `/api/v1/platform/admins`. Adding an admin creates an account with a confirmed password and role names; the API has no email invitation workflow.
- Settings edit the signed-in admin profile and password. Maintenance mode and global app settings are omitted because the platform API does not expose those endpoints.

Protected screens require a validated admin session. Requests send a Sanctum bearer token and JSON Accept header. A 401 clears the session and query cache; validation, forbidden and network errors remain visible with retry controls. Logout revokes the token and clears cached admin data.

Only Barn platform screens and their supporting components remain in the source tree.

## Browser verification

`tests/admin_integration.py` exercises the rendered dashboard against fixtures matching the Laravel controller responses. It checks login errors, session persistence and expiry, search and pagination, detail pages, user edits/deactivation/restoration, barn status updates, payout decisions, role permissions, team admins, settings, retry behavior and logout. Requests are intercepted; it does not access or modify a real backend.

With Python Playwright and Chromium installed, start `pnpm dev` and run:

```sh
python3 tests/admin_integration.py
```

Set `ADMIN_TEST_URL` if the dev server uses a different origin.

See [BACKEND_ISSUES.md](BACKEND_ISSUES.md) for backend findings recorded during integration. Backend code was not modified.
