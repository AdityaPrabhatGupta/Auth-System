# Full Stack Authentication System
This is a basic authentication system built using Node.js, Express, MongoDB, and React.

## Features

* User registration
* User login
* JWT authentication
* Protected route (/profile)
* Logout
## Tech Stack

* Frontend: React.js
* Backend: Node.js, Express.js
* Database: MongoDB
* Authentication: JWT, bcrypt
## Setup

### Backend

cd backend
npm install

Create a `.env` file:

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

Run server:
node server.js

### Frontend

cd frontend
npm install
npm start

## API Endpoints

* POST /api/auth/register
* POST /api/auth/login
* GET /api/auth/profile

## Notes

* Token is stored in localStorage
* Basic implementation for learning purpose