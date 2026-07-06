# Student Management System

A full-stack student management system built with Vue 3, TypeScript, Node.js, Express, and Mongoose.

## Features

- Create, read, update, and delete students
- Search by name, student number, major, email, or phone
- Filter by enrollment status
- Responsive Vue 3 admin interface
- REST API with validation and centralized error handling
- MongoDB persistence through Mongoose

## Project Structure

```text
.
├── client/   # Vue 3 + TypeScript + Vite frontend
└── server/   # Node.js + Express + Mongoose backend
```

## Prerequisites

- Node.js 18+
- MongoDB running locally, or a MongoDB Atlas connection string

## Quick Start

Install dependencies:

```bash
npm install
```

Create backend environment file:

```bash
cp server/.env.example server/.env
```

Start both frontend and backend in development mode:

```bash
npm run dev
```

Frontend: http://localhost:5173

Backend API: http://localhost:5000/api

## Useful Scripts

```bash
npm run dev          # Run client and server together
npm run dev:client   # Run only the frontend
npm run dev:server   # Run only the backend
npm run build        # Build both apps
npm run typecheck    # Type-check client and server
```

## API Endpoints

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/health` | Health check |
| GET | `/api/students` | List students |
| POST | `/api/students` | Create student |
| GET | `/api/students/:id` | Get student |
| PUT | `/api/students/:id` | Update student |
| DELETE | `/api/students/:id` | Delete student |

## Environment

`server/.env`

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/student_management
CLIENT_ORIGIN=http://localhost:5173
```
