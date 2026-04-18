# Role-based products API

Express API with **user signup/login**, **JWT** authentication, and **role-based authorization** (`admin` vs `customer`). Product **reads** are public; **create / update / delete** require an **admin** token.

## Tech stack

- Node.js  
- Express 4  
- PostgreSQL (`pg`)  
- `jsonwebtoken`, `bcrypt` / `bcryptjs`  
- `cors`, `dotenv`  
- `pino`, `pino-http` (logging)  
- `nodemon` (optional: `npm run dev`)

## Prerequisites

- Node.js (LTS)  
- PostgreSQL schema compatible with the app’s queries (users with roles, products)

## Configuration

- **`config/config.env`** — set at least `PORT`, `JWT_SECRET`, and ensure DB settings match what **`config/db.js`** uses (or refactor `db.js` to read all DB fields from env for production).  
- Do **not** commit real secrets to a public repository.

## Setup

```bash
npm install
```

## Run locally

```bash
npm start
```

With file watching:

```bash
npm run dev
```

Port: `process.env.PORT` or **5000** if unset (your `config.env` may override—check the console).

## API overview

### Users (`/api/users`)

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/users/signup` | Register |
| POST | `/api/users/login` | Login (returns JWT) |

### Products (`/api/products`)

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/api/products` | None | List products |
| GET | `/api/products/:id` | None | One product |
| POST | `/api/products` | Admin JWT | Create |
| PUT | `/api/products/:id` | Admin JWT | Update |
| DELETE | `/api/products/:id` | Admin JWT | Delete |

Full contract notes live in **`read.txt`** in this folder.

## Test locally (manual)

1. **Signup** a user (ensure role `admin` or `customer` per your DB/controller rules).  
2. **Login** via `POST /api/users/login`; copy the **access token** from the response.  
3. `GET /api/products` — no `Authorization` header (should succeed).  
4. `POST` / `PUT` / `DELETE` with header:

   `Authorization: Bearer <your_jwt>`

   Use an **admin** token for writes; a **customer** token should be rejected on write routes.

Optional: open `public/static.html` in a browser if you use it as a simple client against this API.
