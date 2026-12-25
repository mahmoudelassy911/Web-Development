# CSE343 Lab 9 - Course Management API (Express, MongoDB & Routers)

Student ID: 24P0333

A Udemy-style backend for managing courses. It uses Express for the server, Mongoose to talk to MongoDB, and an Express Router to keep the course routes in their own file.

## Files

- `server.js` - starts the server, logs each request, connects to MongoDB and mounts the router on `/courses`
- `models/Course.js` - the course schema and model
- `routes/courseRouter.js` - the CRUD endpoints

## How to run

1. Run `npm install`.
2. Copy `.env.example` to `.env` and put your own MongoDB connection string in it. `.env` is not uploaded because it has the database password.
3. Run `npm start`.

The server runs on http://localhost:3000.

## Course fields

| Field | Type | Required |
| --- | --- | --- |
| `title` | String | Yes |
| `description` | String | Yes |
| `instructor` | String | Yes |
| `price` | Number | Yes |
| `category` | String | Yes |
| `enrolledStudents` | Number | No (default 0) |

## Endpoints

| Method | URL | Body (JSON) | Success |
| --- | --- | --- | --- |
| POST | `/courses` | all required fields | 201 + new course |
| GET | `/courses` | - | 200 + all courses |
| GET | `/courses/:id` | - | 200 + the course |
| PUT | `/courses/:id` | the fields to change | 200 + updated course |
| DELETE | `/courses/:id` | - | 200 + success message |

Errors: `400` for missing or wrong fields or an invalid id, `404` when the course does not exist.

## Sample data

```json
{
  "title": "Node.js for Beginners",
  "description": "Build REST APIs with Express and MongoDB",
  "instructor": "Mahmoud El Assy",
  "price": 499,
  "category": "Web Development"
}
```
