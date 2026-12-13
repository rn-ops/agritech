# Roles and responsibilities

## Farmer

- Manages only farms they own.
- Creates and updates crops, farm activities, and soil records for their own farms.
- Views weather and pest information relevant to their farms.
- Browses products and manages their own orders.
- Cannot access another farmer's private records or administrative tools.

## Admin

- Manages users, products, and platform content.
- Reviews system operations and reports.
- Can perform administrative actions only through admin-authorized endpoints.

Authorization is enforced by the API on every protected request. A role check alone is not sufficient for farmer-owned resources: the API must also verify ownership of the specific farm or record.
