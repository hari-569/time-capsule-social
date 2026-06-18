# Time Capsule Social API

Time Capsule Social is an in-progress Node.js and Express backend for a social digital time capsule application. It supports user authentication, JWT-protected routes, capsule creation, capsule feeds, dashboard data, friend features, notifications, mini challenges, and roulette-style capsule discovery.

## Current Status

The backend API structure, route modules, controllers, Mongoose models, and authentication middleware are in place. The project is ready for continued frontend integration and database-backed feature refinement.

## Features

- Express REST API
- MongoDB persistence with Mongoose
- User registration and login
- Password hashing with bcrypt
- JWT authentication middleware
- Capsule model for future-dated messages
- Route groups for feed, dashboard, friends, notifications, challenges, roulette, and user capsules
- Health check endpoint

## Tech Stack

- Node.js
- Express
- MongoDB
- Mongoose
- JSON Web Tokens
- bcryptjs
- dotenv
- nodemon

## Getting Started

Install dependencies:

```bash
npm install
```

Create a local environment file:

```bash
copy .env.example .env
```

Update `.env` with your MongoDB connection string and JWT secret.

Start the server:

```bash
npm start
```

For development with auto-reload:

```bash
npm run dev
```

The API defaults to:

```text
http://localhost:5000
```

Health check:

```text
GET /health
```

## API Areas

- `POST /api/auth/register`
- `POST /api/auth/login`
- `/api/capsule`
- `/api/feed`
- `/api/my-capsules`
- `/api/dashboard`
- `/api/friends`
- `/api/notifications`
- `/api/mini-challenges`
- `/api/roulette`

## Project Note

This repository is suitable to show as an in-progress backend project when paired with clear notes about current functionality, planned frontend integration, and future production hardening.
