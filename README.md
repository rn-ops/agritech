# Agritech

Agritech is a MERN application concept for farm management, agricultural information, and product orders. The repository is organized as a modular monolith: one React client and one Express API, with backend features grouped into modules.

## Project structure

```text
.
├── .github/                 # Issue and pull request templates
├── client/                  # React + Vite application
├── server/                  # Express REST API
├── docs/
│   ├── architecture/        # System, data, API, and MVC design
│   ├── decisions/           # Architecture decision records
│   ├── diagrams/            # Architecture, ER, and user-flow diagrams
│   └── requirements/        # Features and role responsibilities
├── .env.example
└── package.json             # npm workspaces and root scripts
```

## Getting started

Requirements: Node.js 20 or later and npm.

1. Copy `.env.example` to `.env` and set values as needed.
2. Install dependencies from the repository root:

   ```sh
   npm install
   ```

3. Start the client and API together:

   ```sh
   npm run dev
   ```

The Vite client is available at `http://localhost:5173`; the API listens on `http://localhost:5000`. Vite proxies `/api` requests to the API. The starter API includes `GET /api/v1/health`.

Run either workspace by itself with `npm run dev:client` or `npm run dev:server`. Create a production client bundle with `npm run build`.

## Documentation

- [System architecture](docs/architecture/system-architecture.md)
- [Database design](docs/architecture/database-design.md)
- [API design](docs/architecture/api-design.md)
- [MVC pattern](docs/architecture/mvc-pattern.md)
- [Feature requirements](docs/requirements/features.md)
- [Roles and responsibilities](docs/requirements/roles-and-responsibilities.md)
- [ADR-001: Modular monolith](docs/decisions/ADR-001-modular-monolith.md)

The requirements and diagrams describe the intended product architecture. Beyond the health endpoint, the feature APIs and persistence layer are design targets, not implemented functionality.
