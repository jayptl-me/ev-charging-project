# Charging Station Management System

> A comprehensive full-stack web application for managing electric vehicle charging stations with real-time interactive map visualization and advanced geospatial capabilities.

[![Node.js](https://img.shields.io/badge/Node.js-16%2B-green.svg)](https://nodejs.org/)
[![Vue.js](https://img.shields.io/badge/Vue.js-3.x-brightgreen.svg)](https://vuejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-5.x-green.svg)](https://mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

## Table of Contents

- [Overview](#overview)
- [System Architecture](#system-architecture)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Database Schema](#database-schema)
- [Security Features](#security-features)
- [Deployment](#deployment)
- [Performance Optimization](#performance-optimization)
- [Testing](#testing)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

## Overview

The Charging Station Management System is a modern, scalable web application designed to facilitate the management and discovery of electric vehicle charging stations. Built with industry-standard technologies, it provides a comprehensive platform for administrators to manage charging infrastructure and users to locate and utilize charging facilities.

### Business Objectives

- **Infrastructure Management**: Streamline the administration of EV charging networks
- **User Experience**: Provide intuitive station discovery and real-time availability
- **Scalability**: Support growing EV infrastructure demands
- **Data Intelligence**: Offer insights through geospatial analytics

## System Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend API   │    │   Database      │
│   (Vue.js)      │◄──►│   (Express.js)  │◄──►│   (MongoDB)     │
│                 │    │                 │    │                 │
│ • Interactive   │    │ • RESTful API   │    │ • Geospatial    │
│   Map (Mapbox)  │    │ • JWT Auth      │    │   Indexing      │
│ • Responsive UI │    │ • Data Valid.   │    │ • Document      │
│ • Real-time     │    │ • Rate Limiting │    │   Storage       │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Component Breakdown

#### Frontend Layer

- **Vue.js 3** with Composition API for reactive user interfaces
- **Mapbox GL JS** for interactive mapping and geospatial visualization
- **Tailwind CSS** for responsive, utility-first styling
- **Vue Router** for client-side routing and navigation guards

#### Backend Layer

- **Express.js** RESTful API with modular route structure
- **JWT Authentication** for secure user sessions
- **Express Validator** for comprehensive input validation
- **Helmet & CORS** for security hardening

#### Data Layer

- **MongoDB** with geospatial indexing for location-based queries
- **Mongoose ODM** for schema validation and data modeling
- **2dsphere Indexing** for optimized geographic searches

## Key Features

### Authentication & Authorization

- **Secure Registration/Login** with password hashing (bcrypt)
- **JWT Token Management** with automatic refresh
- **Role-based Access Control** (User/Admin permissions)
- **Protected Routes** with navigation guards

### Interactive Mapping

- **Real-time Marker Visualization** with status-based color coding
- **Dynamic Station Details** with popup information windows
- **Geospatial Search** with radius-based filtering
- **Responsive Map Controls** optimized for mobile devices

### Station Management

- **CRUD Operations** with comprehensive validation
- **Advanced Filtering** by status, connector type, power output
- **Batch Operations** for efficient bulk management
- **Audit Trail** with creation/modification tracking

### Search & Discovery

- **Geographic Proximity Search** using MongoDB geospatial queries
- **Multi-criteria Filtering** with combinable search parameters
- **Text-based Search** across station names and descriptions
- **Pagination** for large dataset handling

### User Experience

- **Responsive Design** across desktop, tablet, and mobile
- **Loading States** with skeleton screens and progress indicators
- **Error Handling** with user-friendly error messages
- **Accessibility** compliance with WCAG guidelines

## Technology Stack

### Backend Technologies

| Technology     | Version | Purpose                                |
| -------------- | ------- | -------------------------------------- |
| **Node.js**    | 16+     | JavaScript runtime environment         |
| **Express.js** | 4.18.x  | Web application framework              |
| **MongoDB**    | 5.x     | NoSQL database with geospatial support |
| **Mongoose**   | 8.x     | MongoDB object modeling                |
| **JWT**        | 9.x     | Token-based authentication             |
| **bcryptjs**   | 2.4.x   | Password hashing                       |
| **Helmet**     | 7.x     | Security middleware                    |

### Frontend Technologies

| Technology       | Version | Purpose                           |
| ---------------- | ------- | --------------------------------- |
| **Vue.js**       | 3.5.x   | Progressive JavaScript framework  |
| **Vue Router**   | 4.2.x   | Client-side routing               |
| **Mapbox GL JS** | 3.x     | Interactive mapping library       |
| **Tailwind CSS** | 3.3.x   | Utility-first CSS framework       |
| **Axios**        | 1.6.x   | HTTP client for API communication |
| **Vite**         | 6.x     | Build tool and development server |

## Project Structure

```
charging-station-manager/
├── backend/
│   ├── src/
│   │   ├── controllers/     # Business logic handlers
│   │   ├── middleware/      # Authentication, validation, error handling
│   │   ├── models/          # Database schemas and models
│   │   ├── routes/          # API endpoint definitions
│   │   └── config/          # Database and application configuration
│   ├── .env.example         # Environment variables template
│   ├── package.json         # Backend dependencies
│   └── server.js           # Application entry point
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable Vue components
│   │   ├── views/          # Page-level components
│   │   ├── composables/    # Composition API utilities
│   │   ├── utils/          # Helper functions and utilities
│   │   └── router/         # Route configuration
│   ├── public/             # Static assets
│   ├── .env.example        # Frontend environment template
│   └── package.json        # Frontend dependencies
└── README.md              # Project documentation
```

## Prerequisites

### System Requirements

- **Node.js** 16.x or higher ([Download](https://nodejs.org/))
- **npm** 8.x or higher (included with Node.js)
- **MongoDB** 5.x or higher ([Download](https://www.mongodb.com/try/download/community))

### External Services

- **Mapbox Account** ([Sign up](https://account.mapbox.com/auth/signup/))
  - Required for map visualization and geocoding services
  - Free tier includes 50,000 map loads per month

### Development Tools (Recommended)

- **MongoDB Compass** for database visualization
- **Postman** or **Insomnia** for API testing
- **VS Code** with Vue.js extensions

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd charging-station-manager
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
cd ..
```

### 3. Install Frontend Dependencies

```bash
cd frontend
npm install
cd ..
```

## Configuration

### Backend Configuration

1. **Create Environment File**

```bash
cd backend
cp .env.example .env
```

2. **Configure Environment Variables**

```env
# Database Configuration
MONGODB_URI=mongodb://localhost:27017/charging-station-db
MONGODB_TEST_URI=mongodb://localhost:27017/charging-station-test

# Authentication
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=7d

# Server Configuration
PORT=5000
NODE_ENV=development

# Security
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000
```

### Frontend Configuration

1. **Create Environment File**

```bash
cd frontend
cp .env.example .env
```

2. **Configure Environment Variables**

```env
# API Configuration
VITE_API_URL=http://localhost:5000/api

# Mapbox Configuration
VITE_MAPBOX_TOKEN=your-mapbox-access-token-here

# App Configuration
VITE_APP_NAME=Charging Station Manager
VITE_APP_VERSION=1.0.0
```

## Running the Application

### Development Mode

Run the backend and frontend separately in different terminals:

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### Production Mode

#### Build Frontend

```bash
cd frontend
npm run build
```

#### Start Production Server

```bash
cd backend
npm start
```

### Service URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/api/health

## API Documentation

### Authentication Endpoints

#### Register User

```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john.doe@example.com",
  "password": "SecurePass123"
}
```

#### Login User

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john.doe@example.com",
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

#### Create Station

```http
POST /api/stations
Authorization: Bearer <jwt-token>
Content-Type: application/json

{
  "name": "Downtown Charging Hub",
  "location": {
    "coordinates": [-122.4194, 37.7749],
    "address": "123 Main St, San Francisco, CA"
  },
  "status": "Active",
  "powerOutput": 150,
  "connectorType": "CCS",
  "price": 0.25,
  "description": "Fast charging station in downtown area",
  "amenities": ["WiFi", "Restroom", "Restaurant"]
}
```

#### Update Station

```http
PUT /api/stations/:id
Authorization: Bearer <jwt-token>
Content-Type: application/json

{
  "status": "Maintenance",
  "price": 0.30
}
```

#### Delete Station

```http
DELETE /api/stations/:id
Authorization: Bearer <jwt-token>
```

### Query Parameters

| Parameter       | Type    | Description                  | Example              |
| --------------- | ------- | ---------------------------- | -------------------- |
| `page`          | Integer | Page number (default: 1)     | `?page=2`            |
| `limit`         | Integer | Items per page (default: 10) | `?limit=20`          |
| `status`        | String  | Filter by status             | `?status=Active`     |
| `connectorType` | String  | Filter by connector          | `?connectorType=CCS` |
| `minPower`      | Number  | Minimum power output         | `?minPower=50`       |
| `maxPower`      | Number  | Maximum power output         | `?maxPower=300`      |
| `lat`           | Number  | Latitude for geo search      | `?lat=37.7749`       |
| `lng`           | Number  | Longitude for geo search     | `?lng=-122.4194`     |
| `radius`        | Number  | Search radius in km          | `?radius=10`         |
| `search`        | String  | Text search                  | `?search=downtown`   |

## Database Schema

### Users Collection

```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (enum: ['user', 'admin']),
  preferences: {
    theme: String (enum: ['light', 'dark', 'system'])
  },
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Charging Stations Collection

```javascript
{
  _id: ObjectId,
  name: String,
  location: {
    type: String (default: 'Point'),
    coordinates: [Number, Number], // [longitude, latitude]
    address: String
  },
  status: String (enum: ['Active', 'Inactive', 'Maintenance']),
  powerOutput: Number, // kW
  connectorType: String (enum: ['Type 1', 'Type 2', 'CCS', 'CHAdeMO', 'Tesla Supercharger']),
  price: Number, // per kWh
  description: String,
  amenities: [String],
  operatingHours: {
    monday: { open: String, close: String },
    // ... other days
  },
  createdBy: ObjectId (ref: 'User'),
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Database Indexes

```javascript
// Geospatial index for location queries
db.chargingstations.createIndex({ location: "2dsphere" });

// Compound indexes for common queries
db.chargingstations.createIndex({ status: 1, connectorType: 1 });
db.chargingstations.createIndex({ powerOutput: 1, price: 1 });
```

## Security Features

### Authentication Security

- **Password Hashing** using bcrypt with salt rounds
- **JWT Tokens** with configurable expiration
- **Secure Headers** via Helmet middleware
- **Input Validation** using express-validator

### API Security

- **Rate Limiting** to prevent abuse
- **CORS Configuration** for cross-origin requests
- **Request Size Limits** to prevent large payloads
- **Error Information Sanitization** in production

### Database Security

- **Input Sanitization** to prevent NoSQL injection
- **Schema Validation** using Mongoose
- **Soft Deletes** to maintain data integrity
- **Audit Fields** for tracking changes

## Deployment

### Environment Preparation

#### Production Environment Variables

```env
# Backend (.env)
NODE_ENV=production
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/charging-station-prod
JWT_SECRET=your-production-jwt-secret
FRONTEND_URL=https://your-domain.com

# Frontend (.env.production)
VITE_API_URL=https://api.your-domain.com
VITE_MAPBOX_TOKEN=your-production-mapbox-token
```

### Docker Deployment

#### Dockerfile (Backend)

```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["node", "server.js"]
```

#### Docker Compose

```yaml
version: "3.8"
services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - MONGODB_URI=mongodb://mongo:27017/charging-station
    depends_on:
      - mongo

  mongo:
    image: mongo:5
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db

volumes:
  mongo-data:
```

### Cloud Deployment Options

#### Heroku

```bash
# Install Heroku CLI
npm install -g heroku

# Login and create app
heroku login
heroku create your-app-name

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI=your-mongodb-uri

# Deploy
git push heroku main
```

#### Vercel (Frontend)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd frontend
vercel --prod
```

## ⚡ Performance Optimization

### Backend Optimizations

- **Database Indexing** for frequently queried fields
- **Aggregation Pipelines** for complex geospatial queries
- **Response Compression** using gzip
- **Caching Headers** for static content

### Frontend Optimizations

- **Code Splitting** with dynamic imports
- **Image Optimization** with lazy loading
- **Bundle Analysis** using Vite build tools
- **Service Worker** for offline capabilities

### Database Optimization

```javascript
// Compound indexes for common query patterns
db.chargingstations.createIndex({
  location: "2dsphere",
  status: 1,
});

// Aggregation pipeline optimization
db.chargingstations.aggregate([
  {
    $geoNear: {
      /* optimized geospatial query */
    },
  },
  {
    $match: {
      /* filtered conditions */
    },
  },
  {
    $project: {
      /* selected fields only */
    },
  },
]);
```

## Testing

### Running Tests

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm run test

# Run all tests (from project root)
cd backend && npm test && cd ../frontend && npm run test
```

### Test Coverage

```bash
# Backend coverage
cd backend
npm run test:coverage

# Frontend coverage
cd frontend
npm run test:coverage
```

## Troubleshooting

### Common Issues

#### MongoDB Connection Issues

```bash
# Check MongoDB service
sudo systemctl status mongod

# Start MongoDB service
sudo systemctl start mongod

# Check connection string format
mongodb://username:password@host:port/database
```

#### Mapbox Token Issues

- Verify token is active in Mapbox dashboard
- Check token scope includes necessary permissions
- Ensure HTTPS in production environments

#### Port Conflicts

```bash
# Find process using port
lsof -i :5000

# Kill process
kill -9 <PID>
```

#### Environment Variables Not Loading

- Verify `.env` file location
- Check file naming (no extra extensions)
- Restart development server after changes

### Debug Mode

```bash
# Enable debug logging
DEBUG=app:* npm run dev

# MongoDB query debugging
MONGODB_DEBUG=true npm run server
```

## Contributing

### Development Workflow

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** changes (`git commit -m 'Add amazing feature'`)
4. **Push** to branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Code Standards

#### Backend

- **ESLint** configuration for code consistency
- **Prettier** for automatic code formatting
- **JSDoc** comments for function documentation
- **Error Handling** with proper HTTP status codes

#### Frontend

- **Vue.js Style Guide** compliance
- **Composition API** preferred over Options API
- **TypeScript** migration in progress
- **Accessibility** considerations in UI components

### Commit Message Format

```
type(scope): description

feat(auth): add password reset functionality
fix(map): resolve marker clustering issue
docs(readme): update installation instructions
style(ui): improve button hover states
```

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- **Mapbox** for providing excellent mapping services
- **Vue.js Community** for comprehensive documentation
- **MongoDB** for robust geospatial capabilities
- **Open Source Contributors** who make projects like this possible

## Support

### Getting Help

- **Issues**: [GitHub Issues](https://github.com/your-repo/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-repo/discussions)
- **Email**: support@your-domain.com

### Reporting Bugs

When reporting bugs, please include:

- Operating system and version
- Node.js and npm versions
- Steps to reproduce the issue
- Expected vs actual behavior
- Error messages and stack traces

---

**Developed for the electric vehicle community**
