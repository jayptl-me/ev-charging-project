# Charging Station Management API

A modern REST API built with Node.js, Express, and MongoDB for managing electric vehicle charging stations with user authentication and geospatial features.

## 🚀 Features

- **Authentication & Authorization**

  - JWT-based authentication
  - User registration and login
  - Protected routes
  - Role-based access control

- **Charging Station Management**

  - CRUD operations for charging stations
  - Geospatial queries (find nearby stations)
  - Advanced filtering and search
  - Status management (Active/Inactive/Maintenance)

- **Security & Performance**

  - Rate limiting
  - Input validation
  - Error handling
  - CORS configuration
  - Helmet security middleware

- **Database Features**
  - MongoDB with Mongoose ODM
  - GeoJSON support for locations
  - Indexing for performance
  - Soft delete functionality

## 🛠️ Technologies

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: express-validator
- **Security**: Helmet, CORS, Rate limiting
- **Password Hashing**: bcryptjs

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## 🔧 Installation

1. **Clone the repository and navigate to backend**

   ```bash
   cd backend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment Setup**

   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables in `.env`**

   ```env
   # Server Configuration
   NODE_ENV=development
   PORT=5001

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

5. **Start MongoDB** (if using local installation)

   ```bash
   # macOS with Homebrew
   brew services start mongodb-community

   # Or manually
   mongod
   ```

6. **Start the server**

   ```bash
   # Development mode with auto-reload
   npm run dev

   # Production mode
   npm start
   ```

## 🧪 Testing

Run the comprehensive API test suite:

```bash
# Make sure the server is running first
npm run dev

# In another terminal, run tests
node test-api.js
```

## 📚 API Documentation

### Authentication Endpoints

#### Register User

```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

#### Login User

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

#### Get Current User

```http
GET /api/auth/me
Authorization: Bearer <jwt-token>
```

### Charging Station Endpoints

#### Get All Stations

```http
GET /api/stations?page=1&limit=10&status=Active&lat=37.7749&lng=-122.4194&radius=10
Authorization: Bearer <jwt-token>
```

Query Parameters:

- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)
- `status`: Filter by status (Active/Inactive/Maintenance)
- `connectorType`: Filter by connector type
- `minPower`: Minimum power output
- `maxPower`: Maximum power output
- `lat`, `lng`, `radius`: Geospatial search (radius in km)
- `search`: Text search in name, address, description

#### Get Single Station

```http
GET /api/stations/:id
Authorization: Bearer <jwt-token>
```

#### Create Station

```http
POST /api/stations
Authorization: Bearer <jwt-token>
Content-Type: application/json

{
  "name": "Tesla Supercharger Downtown",
  "location": {
    "coordinates": [-122.4194, 37.7749],
    "address": "123 Main St, San Francisco, CA"
  },
  "status": "Active",
  "powerOutput": 250,
  "connectorType": "Tesla Supercharger",
  "price": 0.28,
  "description": "Fast charging in downtown SF",
  "amenities": ["WiFi", "Restroom", "Shopping"]
}
```

#### Update Station

```http
PUT /api/stations/:id
Authorization: Bearer <jwt-token>
Content-Type: application/json

{
  "status": "Maintenance",
  "powerOutput": 300
}
```

#### Delete Station

```http
DELETE /api/stations/:id
Authorization: Bearer <jwt-token>
```

### Health Check

```http
GET /api/health
```

## 📊 Data Models

### User Model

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

### Charging Station Model

```javascript
{
  name: String (required, 3-100 chars),
  location: {
    type: 'Point',
    coordinates: [longitude, latitude],
    address: String (required, max 200 chars)
  },
  status: String (enum: ['Active', 'Inactive', 'Maintenance']),
  powerOutput: Number (required, 1-500 kW),
  connectorType: String (enum: ['Type 1', 'Type 2', 'CCS', 'CHAdeMO', 'Tesla Supercharger']),
  price: Number (required, min 0),
  description: String (max 500 chars),
  amenities: [String] (enum: ['WiFi', 'Restroom', 'Restaurant', 'Shopping', 'Parking', 'Covered', '24/7']),
  operatingHours: Object,
  createdBy: ObjectId (ref: User),
  isActive: Boolean (default: true),
  timestamps: true
}
```

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt with salt rounds
- **Rate Limiting**: Prevents API abuse
- **Input Validation**: Comprehensive validation with express-validator
- **CORS**: Configurable cross-origin resource sharing
- **Helmet**: Security headers
- **Error Handling**: Secure error responses

## 🌍 Geospatial Features

The API supports advanced geospatial queries:

- **2dsphere indexing** for efficient location queries
- **$near operator** for finding nearby stations
- **Distance-based filtering** with radius parameter
- **GeoJSON Point** format for coordinates

Example: Find stations within 10km of coordinates:

```http
GET /api/stations?lat=37.7749&lng=-122.4194&radius=10
```

## 🚦 Response Format

### Success Response

```json
{
  "message": "Success message",
  "data": {},
  "token": "jwt-token" // (for auth endpoints)
}
```

### Error Response

```json
{
  "message": "Error description",
  "errors": [] // (validation errors if applicable)
}
```

## 📈 Performance Optimizations

- Database indexing on frequently queried fields
- Pagination for large datasets
- Efficient geospatial queries
- Connection pooling with Mongoose
- Request rate limiting

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**

   - Ensure MongoDB is running
   - Check MONGODB_URI in .env file
   - Verify network connectivity for Atlas

2. **JWT Token Invalid**

   - Check JWT_SECRET in .env
   - Ensure token is sent in Authorization header
   - Verify token hasn't expired

3. **Validation Errors**
   - Check request body format
   - Ensure required fields are provided
   - Verify data types match schema

## 📝 Development

### Adding New Features

1. Create model in `src/models/`
2. Add controller in `src/controllers/`
3. Define routes in `src/routes/`
4. Add validation middleware
5. Update tests

### Code Structure

```
src/
├── config/          # Database and other configurations
├── controllers/     # Business logic
├── middleware/      # Custom middleware
├── models/         # Database models
├── routes/         # API routes
└── utils/          # Utility functions
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.
