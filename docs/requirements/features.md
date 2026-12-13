# Feature requirements

## Core features

- **Registration and login (implemented):** Create farmer accounts and authenticate with JWTs.
- **Farmer dashboard (implemented):** Manage farms and crops, check weather, and review orders.
- **Farm management (implemented):** Create, view, update, and delete farms owned by the farmer.
- **Crop management (implemented):** Track crops and their sowing, expected harvest, and status on an owned farm.
- **Current weather (implemented):** Search by city or optionally use browser location to retrieve current conditions.
- **Product catalogue and orders (implemented):** Browse seeded products, place orders, and track status. Inventory is checked and decremented at order time.
- **Admin dashboard (implemented):** View platform counts and users, manage user roles, update order status, and manage the product catalogue.

## Secondary features

- **Weather forecasts:** Display multi-day forecasts for relevant locations.
- **Soil monitoring:** Record and inspect moisture, pH, and nutrient measurements.
- **Pest alerts:** Present relevant pest-risk notifications.
- **Expert consultation:** Connect farmers with agricultural experts.
- **Community forum:** Support farmer discussion and knowledge sharing.
- **Analytics:** Summarize farm and platform activity for the appropriate roles.

## Product constraints

- Farmer access to farms and related records is limited to resources they own.
- Administrative actions require an admin role.
- External weather credentials are stored server-side.
- API endpoints are versioned and return consistent JSON envelopes.

Secondary features are product requirements for future implementation; except current weather, they are not exposed by the MVP.
