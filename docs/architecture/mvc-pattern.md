# MVC pattern

The backend follows MVC with a service layer. React is the user-facing view layer; Express routes expose an API and are not themselves the user-interface view.

## Responsibilities

- **Models:** Mongoose schemas and persistence operations for users, farms, crops, orders, and related records.
- **Views:** React components render the client interface. JSON is the API representation consumed by that client.
- **Routes:** Express routes map HTTP methods and paths to middleware and controllers.
- **Controllers:** Parse validated HTTP input, call services, select status codes, and serialize results.
- **Services:** Implement business rules, ownership checks, orchestration, and weather-provider integration.
- **Middleware:** Handle authentication, authorization, input validation, not-found responses, and centralized errors.

## Request path

`HTTP request → Express middleware → route → controller → service → model/provider → service → controller → JSON response`

Controllers should remain thin: they handle HTTP concerns, while reusable business logic and authorization-sensitive rules belong in services. Models should define persistence structure and database-level constraints, not orchestrate HTTP responses.

The initial Express starter demonstrates this separation with the health route, controller, and service. Feature modules should follow the same pattern as they are implemented.
