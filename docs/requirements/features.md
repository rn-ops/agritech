# Feature requirements

## Core features

- **Registration and login:** Create accounts and authenticate securely.
- **Farmer dashboard:** Summarize the signed-in farmer's farms, crops, weather, and orders.
- **Farm management:** Create, view, update, and delete farms owned by the farmer.
- **Crop management:** Track crops and their sowing, expected harvest, and status on an owned farm.
- **Weather forecasts:** Display current conditions and forecasts for relevant locations.
- **Product catalogue and orders:** Browse products and place and track orders.
- **Admin dashboard:** Provide authorized operational views and management tools.

## Secondary features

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

Secondary features are product requirements for future implementation; they are not currently exposed by the starter application.
