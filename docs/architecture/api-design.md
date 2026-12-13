# API design

The REST API uses the `/api/v1` prefix and JSON request/response bodies. Routes below are implemented unless marked future.

## Endpoint map

| Module | Method and path | Purpose |
| --- | --- | --- |
| Health | `GET /health` | Liveness response. |
| Auth | `POST /auth/register`, `POST /auth/login` | Register a farmer or authenticate and issue a JWT. |
| Auth | `GET /auth/me` | Return the authenticated user's profile. |
| Farms | `GET/POST /farms` | List accessible farms or create one for the caller. |
| Farms | `PATCH/DELETE /farms/:id` | Update or delete an accessible farm. Deleting a farm also deletes its crops. |
| Crops | `GET/POST /farms/:farmId/crops` | List or add crops for an accessible farm. |
| Crops | `PATCH/DELETE /crops/:id` | Update or delete a crop after ownership validation. |
| Weather | `GET /weather/current?city=...` or `?lat=...&lon=...` | Current OpenWeatherMap conditions. Requires server-side `WEATHER_API_KEY`. |
| Products | `GET /products` | Browse active products. |
| Products | `POST /products`, `PATCH/DELETE /products/:id` | Admin-only inventory management; delete deactivates the item. |
| Orders | `GET/POST /orders`, `GET /orders/:id` | List the caller's orders, place an order, or view an owned order. Admins can view all orders. |
| Admin | `GET /admin/users`, `PATCH /admin/users/:id/role` | Admin-only user listing and role management. |
| Admin | `GET /admin/orders`, `PATCH /admin/orders/:id/status` | Admin order listing and forward-only status updates (`placed` → `processing` → `completed`). |
| Admin | `GET /admin/reports` | Admin-only platform counts. |
| Future | Forecast, soil records, and other secondary modules | Not implemented in this MVP. |

## Response conventions

Successful responses use `{ "success": true, "data": ... }`. Failures use `{ "success": false, "error": { "message": "...", "details": ... } }` where appropriate. Use standard HTTP status codes: `400` for invalid input, `401` for unauthenticated requests, `403` for forbidden actions, `404` for missing resources, and `500` for unexpected server errors. Do not expose stack traces or secrets to clients.

Validate all user input at the API boundary. Apply authentication and role checks to protected routes, and check resource ownership for farm, crop, and order records. Soil-record routes are future work; current weather lookup is public and does not expose farm records. Never trust a submitted owner or user ID as proof of authorization.

The weather service uses server-side credentials, validates coordinates, and maps provider failures into API errors. External provider details and credentials do not leak into the public API contract.
