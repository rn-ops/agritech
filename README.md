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

Requirements: Node.js 20.19+ or 22.12+ and npm. The API also requires a MongoDB instance (local or Atlas).

1. Copy `.env.example` to `.env` (PowerShell: `Copy-Item .env.example .env`).
2. Set `MONGODB_URI` to your local MongoDB connection string or an Atlas connection string. Generate a strong `JWT_SECRET` with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"` and paste it into `.env`. Optionally set an OpenWeatherMap `WEATHER_API_KEY`.
3. Install dependencies from the repository root:

   ```sh
   npm install
   ```

4. Seed the starter catalogue. To create an admin login, also set `ADMIN_EMAIL` and an `ADMIN_PASSWORD` of at least 12 characters in `.env` before seeding:

   ```sh
   npm run seed
   ```

5. Start the client and API together:

   ```sh
   npm run dev
   ```

The Vite client is available at `http://localhost:5173`; the API listens on `http://localhost:5000`. Vite proxies `/api` requests to the API. Register a farmer account from the home page, then add a farm and crops, place an order from the seeded catalogue, and check weather by city or with optional browser location permission. Admin accounts can manage products, user roles, and order status.

Run either workspace by itself with `npm run dev:client` or `npm run dev:server`. Create a production client bundle with `npm run build`; run backend checks with `npm test`.

The API will not start if MongoDB is unreachable. The weather feature returns a clear configuration message until `WEATHER_API_KEY` is set. Do not commit `.env` or put provider/database secrets in the client.

If you do not have MongoDB installed locally, use a MongoDB Atlas cluster, create a database user, allow your current IP in the cluster network settings, and put the cluster connection string in `MONGODB_URI`.

## MVP scope

Implemented: farmer registration/login, role-based authorization, farm/crop management, product catalogue and admin inventory controls, order placement with stock checks, order history/admin status progression, admin reports/user-role management, and current weather lookup. Soil records, weather forecasts, pest alerts, bookings, consultation, forums, and analytics beyond the basic counts remain future work.

## Documentation

- [System architecture](docs/architecture/system-architecture.md)
- [Database design](docs/architecture/database-design.md)
- [API design](docs/architecture/api-design.md)
- [MVC pattern](docs/architecture/mvc-pattern.md)
- [Feature requirements](docs/requirements/features.md)
- [Roles and responsibilities](docs/requirements/roles-and-responsibilities.md)
- [ADR-001: Modular monolith](docs/decisions/ADR-001-modular-monolith.md)

The [API design](docs/architecture/api-design.md) distinguishes working MVP routes from future work. The MVP uses one `User` collection with a `farmer` or `admin` role; public registration always creates a farmer. An admin account is created only by the explicit seed command.
