# Charging Station Management System

<img src="frontend/src/assets/logo.svg" width="110" alt="Charging station application logo">

A full-stack web application for managing and discovering electric vehicle
charging stations, with an interactive map and geospatial search.

Charging Station Management System pairs a Vue 3 single-page frontend with an
Express and MongoDB REST API. Signed-in users browse stations on a Mapbox map,
search by proximity and connector type and manage station records through a
token-protected API.

- **Interactive map.** Station markers rendered with Mapbox GL with popup
  details and a geocoder search box, on a responsive layout.
- **Station management.** Create, read, update and delete over the API, with
  express-validator input checking on every write.
- **Geospatial search.** Radius queries in kilometres backed by a MongoDB
  `2dsphere` index, combinable with status, connector, power and text filters.
- **Accounts.** JWT authentication with bcrypt password hashing and a
  user/admin role field; every station and preference route requires a token.
- **User preferences.** A `/api/preferences` endpoint stores per-user
  settings such as the light, dark or system theme.
- **Security middleware.** Helmet headers, CORS restricted to the frontend
  origin, IP rate limiting and 10 MB body caps on every request.

## Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend API   │    │   Database      │
│   (Vue 3)       │◄──►│   (Express)     │◄──►│   (MongoDB)     │
│                 │    │                 │    │                 │
│ • Mapbox GL map │    │ • REST API      │    │ • 2dsphere      │
│ • Vue Router    │    │ • JWT auth      │    │   index         │
│ • Tailwind CSS  │    │ • Rate limiting │    │ • Mongoose ODM  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Technology stack

### Backend

| Technology   | Version | Purpose                          |
| ------------ | ------- | -------------------------------- |
| Express      | 4.18.x  | Web framework                    |
| Mongoose     | 8.x     | MongoDB object modelling         |
| jsonwebtoken | 9.x     | Token authentication (7d expiry) |
| bcryptjs     | 2.4.x   | Password hashing                 |
| Helmet       | 7.x     | Security headers                 |

### Frontend

| Technology   | Version | Purpose                    |
| ------------ | ------- | -------------------------- |
| Vue          | 3.5.x   | UI framework               |
| Vue Router   | 4.2.x   | Client-side routing        |
| Mapbox GL JS | 3.x     | Interactive map            |
| Tailwind CSS | 3.3.x   | Utility-first styling      |
| Axios        | 1.6.x   | HTTP client                |
| Vite         | 6.x     | Dev server and build tool  |

## Project structure

```
├── backend/
│   ├── src/
│   │   ├── config/          # Database connection
│   │   ├── controllers/     # Route handlers
│   │   ├── middleware/      # Auth and error handling
│   │   ├── models/          # Mongoose schemas
│   │   ├── routes/          # API endpoint definitions
│   │   └── utils/           # Token helpers
│   ├── .env.example
│   ├── package.json
│   └── server.js            # Entry point
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable Vue components
│   │   ├── composables/     # Composition API utilities
│   │   ├── router/          # Route configuration
│   │   ├── utils/           # API client
│   │   └── views/           # Page-level components
│   ├── public/
│   ├── .env.example
│   └── package.json
└── README.md
```

## Run it

### Prerequisites

- Node.js 18 or higher (required by Vite 6)
- npm
- A MongoDB database (local install or MongoDB Atlas)
- A Mapbox access token (free tier suffices)

### Install

```bash
cd backend && npm install
cd ../frontend && npm install
```

### Configure

Copy each example file and fill in real values.

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Backend `backend/.env`:

```env
NODE_ENV=development
PORT=5002
MONGODB_URI=mongodb://localhost:27017/charging-stations
JWT_SECRET=change-this-to-a-long-random-string
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
FRONTEND_URL=http://localhost:3000
MAPBOX_ACCESS_TOKEN=your-mapbox-token
```

`PORT` defaults to 5000 when unset; the example ships 5002. JWT tokens are
issued with a fixed 7-day expiry.

Frontend `frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:5002/api
VITE_MAPBOX_ACCESS_TOKEN=your-mapbox-token
VITE_APP_NAME=Charging Station Manager
```

`VITE_API_BASE_URL` must match the backend port you chose.

### Start

```bash
# Terminal 1 - API (defaults to port 5002 from .env)
cd backend && npm run dev

# Terminal 2 - Frontend (port 3000)
cd frontend && npm run dev
```

Then open http://localhost:3000. The API health check is at
`GET /api/health`. For a production build run `npm run build` in `frontend/`
and `npm start` in `backend/`.

## API

All station and preference routes require `Authorization: Bearer <jwt>`.

| Method | Endpoint             | Description                          |
| ------ | -------------------- | ------------------------------------ |
| POST   | `/api/auth/register` | Create an account                    |
| POST   | `/api/auth/login`    | Log in and receive a JWT             |
| GET    | `/api/auth/me`       | Current user profile                 |
| GET    | `/api/stations`      | List stations (paginated, filterable)|
| GET    | `/api/stations/:id`  | Single station                       |
| POST   | `/api/stations`      | Create a station                     |
| PUT    | `/api/stations/:id`  | Update a station                     |
| DELETE | `/api/stations/:id`  | Delete a station                     |
| GET    | `/api/preferences`   | Read user preferences                |
| PUT    | `/api/preferences`   | Update user preferences              |
| GET    | `/api/health`        | Liveness check (no auth)             |

`GET /api/stations` accepts `page`, `limit`, `status`, `connectorType`,
`minPower`, `maxPower`, `lat`, `lng`, `radius` (km) and `search`.

## Data model

A station carries a GeoJSON `location` (`[longitude, latitude]` plus address),
a `status` of `Active`, `Inactive` or `Maintenance`, a `powerOutput` in kW, a
`connectorType` of `Type 1`, `Type 2`, `CCS`, `CHAdeMO` or
`Tesla Supercharger`, a `price` per kWh and an `amenities` list. The schema
indexes `location` with `2dsphere` and adds single-field indexes on `status`,
`connectorType` and `powerOutput`. Users carry `name`, unique `email`, a
bcrypt-hashed `password`, a `role` of `user` or `admin` and a `preferences`
object.

## Development boundary

The repository provides local application and API code; it does not establish a configured production MongoDB or Mapbox account. Use synthetic station and user records, and test account rules and writes against your own development services. Report security issues privately through [SECURITY.md](SECURITY.md).

## License

Apache-2.0 - see [LICENSE](LICENSE) and [NOTICE](NOTICE).
