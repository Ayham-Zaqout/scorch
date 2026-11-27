# Backend handoff (storefront needs)

Storefront uses: `GET /categories`, `GET /products?available=true[&featured=true]`, `GET /products/:slug`,
`GET /locations`, `POST /orders`, `GET /orders/track/:orderNumber`. All existing; no contract changes were made.

## Blocking
- Neon DB is missing the migration adding `imagePublicId` to Category and Location: `/categories` and `/locations` return 500 (Prisma P2022).

## Needed for production
1. **POST /orders hardening**: reject closed locations (`isOpen=false`); enforce option-group `minSelections`/`maxSelections`/SINGLE; verify `productId`s are unique-safe (the product count check breaks when the same product appears on two lines); require `deliveryAddress.street` for DELIVERY; return field-level 400 errors (`{ message, errors:[{field,message}] }`); accept an `Idempotency-Key` header so retries/double taps never create two orders.
2. **Pricing**: `deliveryFee` and `taxAmount` are always 0 and there are no discounts. Add them server-side and keep returning `subtotal/deliveryFee/taxAmount/totalAmount` (the storefront already displays them). Expose currency (`currency: "USD"` on a settings/location endpoint); the storefront assumes USD.
3. **Auth**: `GET /orders`, `GET /orders/:id`, `PATCH /orders/:id/status` are unauthenticated. Protect them (admin JWT). Keep `GET /orders/track/:orderNumber` public but return only customer-safe fields (no full email/phone), and use a higher-entropy order number or require number + phone/email.
4. **Order statuses** used by the storefront: `PENDING, CONFIRMED, PREPARING, READY, COMPLETED, CANCELLED`. Set `estimatedMinutes` when the dashboard confirms an order (shown on the tracking page).
5. **Live updates**: none exists; the storefront polls `GET /orders/track/:n` every 10s while the tab is visible. Preferred: SSE `GET /orders/track/:n/events` emitting `{ status, estimatedMinutes, updatedAt }` on change (or a websocket room per order number).
6. **Opening hours**: `openingHours` is free-form JSON. Standardise on `{ weekday, weekend }` (the storefront renders string or that shape).
