# CSE343 Lab 8 - Mini-Twitter REST API (Express)

Student ID: 24P0333

A Node.js + Express server for the Mini-Twitter API designed in Lab 7.
Data is stored in JavaScript arrays and objects in memory, so it resets every time the server restarts.

## How to run

```
npm install
npm start
```

The server runs on http://localhost:3000.
Use `npm run dev` instead to restart the server automatically when you save `index.js`.

## Endpoints

| Method | URL                   | Body (JSON)                       | Success       |
|--------|-----------------------|-----------------------------------|---------------|
| GET    | `/posts`              | -                                 | 200 + all posts |
| GET    | `/posts/:id`          | -                                 | 200 + the post  |
| POST   | `/posts`              | `{ "name": "...", "content": "..." }` | 201 + new post  |
| PUT    | `/posts/:id`          | `{ "name": "...", "content": "..." }` (one or both) | 200 + updated post |
| DELETE | `/posts/:id`          | -                                 | 204 (also deletes its comments) |
| GET    | `/posts/:id/comments` | -                                 | 200 + the post's comments |
| POST   | `/posts/:id/comments` | `{ "comment": "..." }`            | 201 + new comment |

- A post looks like `{ "id": 1, "name": "Hello", "content": "I am making a rest api" }`.
  `title` is also accepted instead of `name` (as in the lab slide example).
- A comment looks like `{ "id": 1, "postId": 1, "comment": "This is a great start!" }`.
- Errors: `400` for missing fields or bad JSON, `404` when the post does not exist.

## Testing with Postman

Import `mini-twitter-local.postman_collection.json` into Postman (File > Import).
It has one request for each endpoint, all pointing at `http://localhost:3000`.
Run "Create post" first so there is a post with id 1.

## Using it with the Lab 7 React app

The server sends CORS headers, so the Lab 7 frontend (on http://localhost:5173) can call it.
In the Lab 7 `api.js`, change the base URL to `http://localhost:3000`.
