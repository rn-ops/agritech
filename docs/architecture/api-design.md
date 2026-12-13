# API design

The REST API uses the `/api/v1` prefix and JSON request/response bodies. The running starter currently implements only `GET /api/v1/health`; the table below is the intended endpoint design.

## Endpoint map

| Module | Method and path | Purpose |
| --- | --- | --- |
| Auth | `POST /auth/register` | Register a farmer account. |
| Auth | `POST /auth/login` | Authenticate and issue a token. |
| Auth | `GET /auth/me` | Return the authenticated user's profile. |
| Farms | `GET/POST /farms` | List the caller's farms or create one. |
| Farms | `GET/PATCH/DELETE /farms/:id` | Read or manage an owned farm. |
| Crops | `GET/POST /farms/:farmId/crops` | List or add crops for an owned farm. |
| Crops | `GET/PATCH/DELETE /crops/:id` | Read or manage a crop after ownership validation. |
| Weather | `GET /weather/current`, `GET /weather/forecast` | Retrieve weather for an authorized farm/location. |
| Soil | `GET/POST /farms/:farmId/soil-records` | Read or record soil measurements. |
| Products | `GET /products`, `GET /products/:id` | Browse the product catalogue. |
| Orders | `GET/POST /orders` | List the caller's orders or place an order. |
| Orders | `GET /orders/:id` | Read an owned order (admin access may be broader). |
| Admin | `GET /admin/users`, `GET /admin/reports` | Admin-only user and report operations. |

## Response conventions

Successful responses use `{ "success": true, "data": ... }`. Failures use `{ "success": false, "error": { "message": "...", "details": ... } }` where appropriate. Use standard HTTP status codes: `400` for invalid input, `401` for unauthenticated requests, `403` for forbidden actions, `404` for missing resources, and `500` for unexpected server errors. Do not expose stack traces or secrets to clients.

Validate all user input at the API boundary. Apply authentication and role checks to protected routes, and check resource ownership for farm, crop, soil, weather, and order records. Never trust a submitted owner or user ID as proof of authorization.

The weather service uses server-side credentials and should handle provider timeouts and errors explicitly. External provider details should not leak into the public API contract.
