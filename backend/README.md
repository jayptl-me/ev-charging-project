# Charging Station Management API

A REST API built with Node.js, Express and MongoDB for managing electric
vehicle charging stations, with user authentication and geospatial queries.

## Features

- **Authentication and authorisation**

  - JWT-based authentication
  - User registration and login
  - Protected routes
  - User/admin role field

- **Charging station management**

  - CRUD operations for charging stations
  - Geospatial queries (find nearby stations)
  - Filtering by status, connector type, power and text search
  - Status management (Active/Inactive/Maintenance)

- **Security**

  - Rate limiting
  - Input validation with express-validator
  - Centralised error handling
  - CORS configuration
  - Helmet security middleware

- **Database**

  - MongoDB with Mongoose ODM
  - GeoJSON support for locations
  - Indexes on location, status, connector type and power

## Technologies

- **Runtime**: Node.js
- **Framework**: Express
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens, 7-day expiry)
- **Validation**: express-validator
- **Security**: Helmet, CORS, express-rate-limit
- **Password hashing**: bcryptjs

## Prerequisites

- Node.js 18 or higher
- MongoDB (local installation or MongoDB Atlas)
- npm

## Installation

1. Install dependencies

   ```bash
   cd backend
   npm install
   ```

2. Environment setup

   ```bash
   cp .env.example .env
   ```

3. Configure environment variables in `.env`

   ```env
   # Server Configuration
   NODE_ENV=development
   PORT=5002

   # Database Configuration
   MONGODB_URI=mongodb://localhost:27017/charging-stations
   # For MongoDB Atlas:
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/charging-stations

   # JWT Configuration
   JWT_SECRET=your-super-secret-jwt-key-min-32-chars

   # Rate Limiting
   RATE_LIMIT_WINDOW_MS=900000
   RATE_LIMIT_MAX_REQUESTS=100

   # Frontend URL (for CORS)
   FRONTEND_URL=http://localhost:3000

   # Mapbox (optional for geocoding)
   MAPBOX_ACCESS_TOKEN=your-mapbox-token
   ```

4. Start MongoDB (if using a local installation)

   ```bash
   # macOS with Homebrew
   brew services start mongodb-community

   # Or manually
   mongod
   ```

5. Start the server

   ```bash
   # Development mode with auto-reload
   npm run dev

   # Production mode
   npm start
   ```

## API endpoints

All station and preference routes require
`Authorization: Bearer <jwt-token>`.

### Authentication

| Method | Endpoint             | Description          |
| ------ | -------------------- | -------------------- |
| POST   | `/api/auth/register` | Create an account    |
| POST   | `/api/auth/login`    | Log in, returns JWT  |
| GET    | `/api/auth/me`       | Current user profile |

### Charging stations

| Method | Endpoint            | Description            |
| ------ | ------------------- | ---------------------- |
| GET    | `/api/stations`     | List stations          |
| GET    | `/api/stations/:id` | Single station         |
| POST   | `/api/stations`     | Create a station       |
| PUT    | `/api/stations/:id` | Update a station       |
| DELETE | `/api/stations/:id` | Delete a station       |

`GET /api/stations` accepts `page`, `limit`, `status`, `connectorType`,
`minPower`, `maxPower`, `lat`, `lng`, `radius` (km) and `search`.

Example: find stations within 10 km of a point:

```http
GET /api/stations?lat=37.7749&lng=-122.4194&radius=10
```

### User preferences

| Method | Endpoint           | Description         |
| ------ | ------------------ | ------------------- |
| GET    | `/api/preferences` | Read preferences    |
| PUT    | `/api/preferences` | Update preferences  |

### Health check

```http
GET /api/health
```

## Data models

### User

```javascript
{
  name: String (required, 2-50 chars),
  email: String (required, unique, valid email),
  password: String (required, min 6 chars, hashed),
  role: String (enum: ['user', 'admin'], default: 'user'),
  isActive: Boolean (default: true),
  timestamps: true
}
```

### Charging station

```javascript
{
  name: String (required, 3-100 chars),
  location: {
    type: 'Point',
    coordinates: [longitude, latitude],
    address: String (required, max 200 chars)
  },
  status: String (enum: ['Active', 'Inactive', 'Maintenance']),
  powerOutput: Number (required, kW),
  connectorType: String (enum: ['Type 1', 'Type 2', 'CCS', 'CHAdeMO', 'Tesla Supercharger']),
  price: Number (required, per kWh),
  description: String (max 500 chars),
  amenities: [String] (enum: ['WiFi', 'Restroom', 'Restaurant', 'Shopping', 'Parking', 'Covered', '24/7']),
  operatingHours: Object,
  createdBy: ObjectId (ref: User),
  isActive: Boolean (default: true),
  timestamps: true
}
```

## Geospatial features

- `2dsphere` index on `location` for proximity queries
- Radius filtering in kilometres via `lat`, `lng` and `radius`
- GeoJSON Point format for coordinates

## Project structure

```
src/
├── config/          # Database connection
├── controllers/     # Route handlers
├── middleware/      # Auth and error handling
├── models/          # Mongoose schemas
├── routes/          # API endpoint definitions
└── utils/           # Token helpers
```

## License

Apache-2.0 - see [LICENSE](../LICENSE) and [NOTICE](../NOTICE).
