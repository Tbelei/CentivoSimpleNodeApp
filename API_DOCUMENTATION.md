# API Documentation

## Overview

The Centivo User API provides a simple endpoint to retrieve user data from MongoDB with age filtering.

## Base URL

```
http://localhost:3000
```

## Endpoints

### GET /users/:id

Retrieves a user by their MongoDB ObjectId, but only if they are over 21 years old.

**URL Parameters:**
- `id` (string, required): MongoDB ObjectId of the user

**Response:**

**Success (200 OK):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "johndoe@email.com",
  "age": 30
}
```

**Error Responses:**

**400 Bad Request - Invalid ObjectId:**
```json
{
  "error": "Invalid user ID format",
  "message": "Please provide a valid MongoDB ObjectId"
}
```

**404 Not Found - User not found or age ≤ 21:**
```json
{
  "error": "User not found",
  "message": "User does not exist or is not over 21 years old"
}
```

**500 Internal Server Error:**
```json
{
  "error": "Internal server error",
  "message": "An error occurred while retrieving the user"
}
```

### GET /health

Health check endpoint to verify the server is running.

**Response:**
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

## Usage Examples

### Using cURL

```bash
# Health check
curl http://localhost:3000/health

# Get user by ID (replace with actual ObjectId)
curl http://localhost:3000/users/507f1f77bcf86cd799439011

# Test invalid ObjectId
curl http://localhost:3000/users/invalid-id
```

### Using JavaScript/Node.js

```javascript
const axios = require('axios');

// Get user by ID
async function getUser(userId) {
  try {
    const response = await axios.get(`http://localhost:3000/users/${userId}`);
    console.log('User:', response.data);
  } catch (error) {
    if (error.response) {
      console.log('Error:', error.response.data);
    } else {
      console.log('Network error:', error.message);
    }
  }
}

getUser('507f1f77bcf86cd799439011');
```

### Using Python

```python
import requests

def get_user(user_id):
    try:
        response = requests.get(f'http://localhost:3000/users/{user_id}')
        response.raise_for_status()
        return response.json()
    except requests.exceptions.HTTPError as e:
        print(f'HTTP Error: {e.response.json()}')
    except requests.exceptions.RequestException as e:
        print(f'Network Error: {e}')

# Usage
user = get_user('507f1f77bcf86cd799439011')
```

## Testing Scenarios

### 1. Valid User Over 21
- **Input:** Valid ObjectId of user with age > 21
- **Expected:** 200 OK with user data

### 2. Valid User Under 21
- **Input:** Valid ObjectId of user with age ≤ 21
- **Expected:** 404 Not Found

### 3. Invalid ObjectId
- **Input:** Invalid ObjectId format (e.g., "invalid-id")
- **Expected:** 400 Bad Request

### 4. Non-existent User
- **Input:** Valid ObjectId format but non-existent user
- **Expected:** 404 Not Found

### 5. Server Health
- **Input:** GET /health
- **Expected:** 200 OK with status message

## Database Schema

The API expects a MongoDB collection named "users" with the following schema:

```javascript
{
  "_id": ObjectId,      // MongoDB ObjectId
  "name": String,       // User's full name
  "email": String,      // User's email address
  "age": Number         // User's age (must be > 21 to be returned)
}
```

## Error Handling

The API implements comprehensive error handling:

1. **ObjectId Validation:** Checks if the provided ID is a valid MongoDB ObjectId format
2. **Age Filtering:** Only returns users with age > 21
3. **Not Found:** Returns 404 for non-existent users or users under 21
4. **Server Errors:** Gracefully handles database connection issues and other server errors
5. **Route Not Found:** Returns 404 for undefined routes

## Security Considerations

- CORS is enabled for cross-origin requests
- Input validation prevents ObjectId injection
- Error messages don't expose sensitive information
- Database queries use parameterized inputs
