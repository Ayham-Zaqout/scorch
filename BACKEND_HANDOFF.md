# Scorch integration and deployment

The storefront and dashboard use the same backend through the same-origin `/api/backend` proxy. Set `API_URL` (or `NEXT_PUBLIC_API_URL`) to the backend origin before building each frontend.

## Implemented

- Public catalog and order creation; authenticated ADMIN access for catalog changes, orders, analytics and uploads.
- Server-side option/location validation, integer-cent pricing, duplicate-product lines and UUID request idempotency (`idempotencyKey` in the order body).
- Random order numbers and public tracking responses without customer contact or address data.
- Validated order transitions with optional `expectedStatus` and atomic conflict checks.
- Refresh-token rotation using an HttpOnly cookie through the frontend proxy.
- Additive migrations for authentication, order idempotency and image public IDs.

## Deployment requirements

Run the backend with `npm start`; its prestart applies migrations. Configure `DATABASE_URL`, two distinct random JWT secrets of at least 32 characters (`JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`), and the exact `STORE_URL`/`DASHBOARD_URL` origins. Configure Cloudinary for uploads. See the backend `.env.example`.

Create the first administrator explicitly with `BOOTSTRAP_ADMIN_EMAIL`, `BOOTSTRAP_ADMIN_PASSWORD` (at least 12 characters), optional `BOOTSTRAP_ADMIN_NAME`, then `npm run db:seed`. Existing accounts are preserved. No default administrator credentials are included.

## Remaining limitations

- Tracking polls every 10 seconds and dashboard orders every 15 seconds while visible; no WebSocket/SSE channel is implemented.
- Coupons, editable business settings and password-reset email delivery are not implemented. Their interfaces must not claim success.
- Currency is currently USD; delivery fee and tax retain their existing zero values until business rules are configured.
- Large order lists still need server pagination as volume grows.
- Cloudinary uploads and live production administrator provisioning were not exercised during this review.

## Verification

A real isolated PostgreSQL database with fictional fixtures was used for six backend regression tests, including permissions, order pricing, idempotency, tracking privacy, status conflicts and token rotation. Browser checks covered storefront checkout to dashboard status update, session refresh and responsive layouts. Frontend lint, unit checks and production builds passed. Production customer records were not used for testing.
