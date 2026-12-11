# MERN-FSD — User Management CRUD API

Backend REST API for the T.I.M.E MERN FSD exercise using Node.js, Express, Mongoose and MongoDB.

## Setup
1. Install Node.js LTS and MongoDB (local or Atlas).
2. Open this folder in VS Code and run `npm install`.
3. Copy `.env.example` to `.env` and set `MONGO_URI` to your database connection string.
4. Start with `npm start` (or `npm run dev` for auto-reload).
5. Server default: `http://localhost:5000`.

## Endpoints
| Method | Route | Purpose |
|---|---|---|
| GET | `/health` | Health check |
| POST | `/api/users` | Create user |
| GET | `/api/users` | Get all users |
| GET | `/api/users/:id` | Get one user |
| PATCH | `/api/users/:id` | Update supplied fields |
| DELETE | `/api/users/:id` | Delete user |

## User rules
- `name`: required, trimmed, not blank.
- `email`: required, valid format, lowercased and unique.
- `password`: minimum 8 characters, at least one uppercase, lowercase and special character; bcrypt hashed and never returned.
- `age`: integer and at least 18.
- `role`: `USER` or `ADMIN`; defaults to `USER`.

Create request example:
```json
{"name":"Arun Kumar","email":"arun@example.com","password":"Secure@123","age":24}
```

## Postman
Import `postman/MERN-FSD-User-Management.postman_collection.json`. Set `baseUrl` to `http://localhost:5000`. The create request stores the created ID for the following requests.

## MongoDB Compass
Connect using the same URI. The database is `time_user_management` for the example local URI; inspect the `users` collection. Confirm password values start with `$2` and the email unique index exists.

Never commit `.env` or `node_modules`. `.gitignore` already excludes both.
