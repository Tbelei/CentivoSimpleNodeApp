# Centivo User API

A Node.js Express API that retrieves user data from MongoDB Atlas with age filtering.

## What it does

This API has one main endpoint: `GET /users/:id` that finds users by their ID, but only returns users who are over 21 years old.

## Project Structure

```
config/          # Database connection
controllers/     # Request handlers
middleware/      # Error handling
models/          # Database operations
routes/          # API endpoints
scripts/         # Database seeding
utils/           # Logging
```

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create environment file:
   ```bash
   cp env.example .env
   ```

3. Seed the database:
   ```bash
   node scripts/seed-data.js
   ```

4. Start the server:
   ```bash
   npm start
   ```

## API Endpoints

- `GET /users/:id` - Get user by ID (only returns users over 21)
- `GET /health` - Check if server is running

## Testing

Run the test script:
```bash
node test-api.js
```

## Environment Variables

- `MONGODB_URI` - Your MongoDB Atlas connection string
- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment mode
