# DevTrack – Team Project & Issue Tracker

A beginner-friendly full-stack project for demonstrating the skills expected in a Junior Software Associate role.

## Features
- Register and login using JWT authentication
- Create, view, update and delete tasks (CRUD)
- Task status: To Do, In Progress, Done
- REST API built with Node.js and Express
- MongoDB persistence with Mongoose
- React frontend
- Basic validation and centralized error handling

## Tech stack
React + Vite, JavaScript, Node.js, Express.js, MongoDB, Mongoose, JWT, Git.

## Run locally
### 1. Requirements
Install Node.js (LTS) and MongoDB Community Server, or create a MongoDB Atlas database.

### 2. Backend
```bash
cd server
npm install
```
Copy `.env.example` to `.env` and update `MONGO_URI` and `JWT_SECRET`.
```bash
npm run dev
```
Backend runs at `http://localhost:5000`.

### 3. Frontend
Open another terminal:
```bash
cd client
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Login and receive JWT |
| GET | `/api/tasks` | List logged-in user's tasks |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |
| GET | `/api/health` | API health check |

Protected task routes require `Authorization: Bearer <token>`.

## Suggested GitHub description
A full-stack task and issue tracker built with React, Node.js, Express, MongoDB and JWT authentication. Demonstrates REST API development, CRUD operations, database integration and frontend-backend communication.

## Before publishing
- Never upload your real `.env` file or credentials.
- Add screenshots of the running application to the README.
- Test registration, login and each CRUD operation.
- Replace this README's author section with your own GitHub profile if desired.
