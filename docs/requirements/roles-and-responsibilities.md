# Roles and responsibilities

## Farmer

- Manages only farms they own.
- Creates and updates crops for their own farms. Farm activities and soil records are future work.
- Views current weather for a searched city or optionally selected location.
- Browses products and manages their own orders.
- Cannot access another farmer's private records or administrative tools.

## Admin

- Manages user roles and the product catalogue.
- Reviews orders, updates order status, and views platform summary counts.
- Can perform administrative actions only through admin-authorized endpoints.

Authorization is enforced by the API on every protected request. A role check alone is not sufficient for farmer-owned resources: the API must also verify ownership of the specific farm or record.
