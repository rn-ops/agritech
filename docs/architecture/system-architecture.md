# System architecture

## Overview

Agritech uses a MERN stack: MongoDB for persistence, Express and Node.js for the API, and React for the browser application. The client is built with Vite. The server is a modular monolith: independently organized domain modules run in one API process and can share application services and persistence.

![Agritech system architecture](../diagrams/system-architecture.png)

## Components and communication

- The React client renders the user interface and calls the REST API over HTTPS using JSON.
- The Express API is versioned under `/api/v1`, validates requests, applies authentication and authorization, and delegates domain work to services.
- MongoDB stores application records. Mongoose models and repositories are the planned persistence boundary.
- The weather module calls a configured external weather provider from the server. Provider credentials remain in server environment variables; the browser never receives them.
- Configuration is supplied through environment variables. `.env.example` documents local-development settings without containing real credentials.

In development, Vite proxies `/api` to the local Express server. In deployment, serve the client and API over HTTPS and configure the allowed client origin explicitly.

## Security boundaries

Authentication is planned with JWTs and password hashes generated with bcrypt. Protected routes authenticate the caller, check role permissions, and enforce resource ownership at the service or authorization boundary. Farmer-owned records must never be exposed based only on a client-supplied identifier. Administrative actions require the admin role. Secrets and tokens must not be logged or committed.

## Request lifecycle

1. The client sends a versioned HTTP request.
2. Express applies cross-origin and JSON middleware, then matches the route.
3. Route middleware authenticates and validates the request where required.
4. The controller translates HTTP input into a service call.
5. Services enforce business rules and ownership, and use models to access MongoDB or a configured external provider.
6. The controller returns a consistent JSON response; centralized error middleware formats failures.

See [MVC pattern](mvc-pattern.md), [API design](api-design.md), and [database design](database-design.md).
