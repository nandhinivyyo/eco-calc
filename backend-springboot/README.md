# Carbon Footprint Calculator - Spring Boot Backend

This is the backend API for the Carbon Footprint Calculator application built with Spring Boot and MySQL.

## Features

- User registration with auto-generated unique IDs
- Carbon footprint calculation based on transportation, energy, and lifestyle data
- Rankings and leaderboard functionality
- Statistics and analytics
- RESTful API endpoints
- MySQL database integration

## Prerequisites

- Java 17 or higher
- Maven 3.6 or higher
- MySQL 8.0 or higher

## Setup Instructions

### 1. Database Setup

1. Install MySQL and create a database:
```sql
CREATE DATABASE carbon_footprint_db;
```

2. Update the database configuration in `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/carbon_footprint_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### 2. Run the Application

1. Clone the project and navigate to the backend directory
2. Run the application:
```bash
mvn spring-boot:run
```

The API will be available at `http://localhost:8080`

### 3. API Endpoints

#### User Management
- `POST /api/users/register` - Register a new user
- `GET /api/users/check/{userId}` - Check if user exists

#### Carbon Footprint
- `POST /api/carbon/calculate` - Calculate carbon footprint
- `GET /api/carbon/rankings` - Get user rankings
- `GET /api/carbon/statistics` - Get statistics

## API Documentation

### Register User
```http
POST /api/users/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 25,
  "institute": "MIT",
  "department": "Computer Science",
  "year": "2024"
}
```

Response:
```json
{
  "success": true,
  "userId": "123a",
  "message": "User registered successfully"
}
```

### Calculate Carbon Footprint
```http
POST /api/carbon/calculate
Content-Type: application/json

{
  "userId": "123a",
  "carMiles": 100,
  "carType": "sedan",
  "publicTransportHours": 5,
  "flightsPerYear": 2,
  "electricityBill": 150,
  "heatingType": "gas",
  "homeSize": "medium",
  "dietType": "omnivore",
  "shoppingFrequency": "monthly",
  "recyclingFrequency": "often"
}
```

Response:
```json
{
  "success": true,
  "data": {
    "totalEmissions": 8750.5,
    "transportEmissions": 4400.0,
    "energyEmissions": 2900.0,
    "lifestyleEmissions": 1450.5,
    "impactLevel": "Medium",
    "userId": "123a"
  }
}
```

### Get Rankings
```http
GET /api/carbon/rankings
```

Response:
```json
{
  "success": true,
  "data": [
    {
      "rank": 1,
      "userId": "123a",
      "name": "John Doe",
      "institute": "MIT",
      "department": "Computer Science",
      "year": "2024",
      "carbonFootprint": 8750.5
    }
  ]
}
```

## Frontend Integration

Update your frontend API calls to point to `http://localhost:8080/api/`:

```javascript
// Example frontend integration
const API_BASE_URL = 'http://localhost:8080/api';

// Register user
const registerUser = async (userData) => {
  const response = await fetch(`${API_BASE_URL}/users/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  });
  return response.json();
};

// Calculate carbon footprint
const calculateFootprint = async (carbonData) => {
  const response = await fetch(`${API_BASE_URL}/carbon/calculate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(carbonData),
  });
  return response.json();
};
```

## Database Schema

The application will automatically create the following tables:
- `users` - User information
- `carbon_footprints` - Carbon footprint calculations

## CORS Configuration

CORS is configured to allow requests from your frontend application. Update the allowed origins in `CorsConfig.java` if needed.

## Production Deployment

For production deployment:
1. Update the database configuration for your production MySQL instance
2. Set appropriate CORS origins
3. Configure logging levels
4. Use environment variables for sensitive configuration