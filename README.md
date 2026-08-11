# Wanderlust Server

This is the backend API for the Wanderlust project.

## Contact / Project Links

- Frontend repo: https://github.com/tafsin90/wanderlust_client
- Frontend live: https://wanderlust-lac-two.vercel.app/
- Backend repo: https://github.com/tafsin90/wanderlust-server
- Backend live: https://wanderlust-server-ruby.vercel.app/

---

## Overview

Wanderlust Server is built with Node.js and Express.js and connects to a MongoDB database to manage destinations and user bookings for the Wanderlust travel application.

It exposes REST API endpoints for:

- fetching featured destinations
- listing all destinations
- adding new destinations
- viewing a single destination
- updating/deleting destination records
- viewing user bookings
- creating and deleting bookings

---

## Technologies and Packages Used

- Node.js
- Express.js
- MongoDB
- MongoDB Node Driver
- CORS
- dotenv
- jose-cjs

---

### Core package dependencies

From the project package file:

- `express` - server framework
- `mongodb` - MongoDB database connectivity
- `cors` - enables cross-origin requests
- `dotenv` - reads environment variables from `.env`
- `jose-cjs` - JWT verification with JWKS



## Notes

- The app connects to the MongoDB database named `wonderlust`.
- Destination data is stored in the `destinations` collection.
- Booking data is stored in the `bookings` collection.
- The deployment configuration for Vercel is defined in `vercel.json`.

---

## Prerequisites

Before running the project locally, make sure you have:

- Node.js installed
- npm installed
- MongoDB connection string
- Git installed

---

## Clone the Repository

```bash
git clone https://github.com/tafsin90/wanderlust-server.git
cd wanderlust-server
```

---

## Install Dependencies

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the root of the project and add the following values:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:3000
```

Notes:

- `PORT` is the port the backend will run on locally.
- `MONGODB_URI` is your MongoDB Atlas or local MongoDB connection string.
- `CLIENT_URL` is used for JWT validation and should match your frontend base URL.

---

## Run the Project Locally

Start the server:

```bash
node index.js
```

If you are using a process manager like `nodemon`, you can also run:

```bash
npx nodemon index.js
```

The backend should then be available at:

```text
http://localhost:5000
```

---

## Base URLs

### Local development

```text
http://localhost:5000
```

### Production / deployed backend

```text
https://wanderlust-server-ruby.vercel.app
```

---

## API Endpoints

All API endpoints below are relative to the backend base URL.

### 1) Health check

```http
GET /
```

Returns:

```json
"server is running"
```

---

### 2) Get featured destinations

```http
GET /featured
```

Returns the first 3 destination documents from the MongoDB collection.

Example:

```bash
curl http://localhost:5000/featured
```

---

### 3) Get all destinations

```http
GET /destination
```

Returns all destination items.

Example:

```bash
curl http://localhost:5000/destination
```

---

### 4) Add a destination

```http
POST /destination
```

Request body example:

```json
{
  "title": "Paris",
  "country": "France",
  "description": "Beautiful city of lights",
  "price": 1200,
  "image": "https://example.com/paris.jpg"
}
```

Example:

```bash
curl -X POST http://localhost:5000/destination \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Paris",
    "country": "France",
    "description": "Beautiful city of lights",
    "price": 1200,
    "image": "https://example.com/paris.jpg"
  }'
```

---

### 5) Get a single destination by ID

```http
GET /destination/:id
```

This route is protected and requires a valid JWT token.

Headers:

```http
Authorization: Bearer <token>
```

Example:

```bash
curl http://localhost:5000/destination/64f9ab1c2d8f0a1234567890 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

### 6) Update a destination

```http
PATCH /destination/:id
```

Updates a destination record by its MongoDB `_id`.

Example:

```bash
curl -X PATCH http://localhost:5000/destination/64f9ab1c2d8f0a1234567890 \
  -H "Content-Type: application/json" \
  -d '{
    "price": 1400,
    "description": "Updated description"
  }'
```

---

### 7) Delete a destination

```http
DELETE /destination/:id
```

Deletes a destination by ID.

Example:

```bash
curl -X DELETE http://localhost:5000/destination/64f9ab1c2d8f0a1234567890
```

---

### 8) Get bookings for a user

```http
GET /mybookings/:userId
```

Fetches all bookings for a specific user.

Example:

```bash
curl http://localhost:5000/mybookings/user_123
```

---

### 9) Create a booking

```http
POST /booking
```

This route is protected and requires a valid JWT token.

Headers:

```http
Authorization: Bearer <token>
```

Request body example:

```json
{
  "userId": "user_123",
  "destinationId": "64f9ab1c2d8f0a1234567890",
  "travelerCount": 2,
  "date": "2026-08-20",
  "status": "confirmed"
}
```

Example:

```bash
curl -X POST http://localhost:5000/booking \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "userId": "user_123",
    "destinationId": "64f9ab1c2d8f0a1234567890",
    "travelerCount": 2,
    "date": "2026-08-20",
    "status": "confirmed"
  }'
```

---

### 10) Delete a booking

```http
DELETE /mybookings/:id
```

Deletes a booking by its MongoDB document ID.

Example:

```bash
curl -X DELETE http://localhost:5000/mybookings/64f9ab1c2d8f0a1234567890
```

---

## Authentication

The following routes require JWT-based authentication:

- `GET /destination/:id`
- `POST /booking`

Use the Authorization header format:

```http
Authorization: Bearer <jwt_token>
```

The server validates the JWT using the frontend's JWKS endpoint through the `CLIENT_URL` environment variable.

---

## Project Status

This backend is set up and deployed for the Wanderlust application. It can be used with the frontend app locally or through the live deployment.
