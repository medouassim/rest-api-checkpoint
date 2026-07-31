# REST API Checkpoint

A simple REST API built with Express and Mongoose for managing users.

## Tech Stack
- Node.js
- Express
- MongoDB / Mongoose
- dotenv

## Project Structure
config/.env
models/User.js
server.js

## Setup

1. Install dependencies
npm install

2. Create config/.env
PORT=5000
MONGO_URI=your_mongodb_connection_string

3. Run the server
npm start

## API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | /users | Get all users |
| POST | /users | Add a new user |
| PUT | /users/:id | Edit a user by ID |
| DELETE | /users/:id | Delete a user by ID |

## User Model
{
  name: String,
  email: String,
  age: Number
}
