# TaskSphere – Personal Task Management Web App

A simple full‑stack project where users can register, log in, and manage their tasks (CRUD).

## Tech Stack
- Backend: Node.js, Express.js
- Database: MongoDB (Mongoose)
- Frontend: HTML, CSS, Vanilla JavaScript

## Features
- User registration and login (JWT)
- Password hashing with bcrypt
- Auth‑protected task CRUD per‑user
- Mark complete, pending/completed counts
- Bonus: search, sort, responsive layout, dark mode toggle

## Project Structure
```
tasksphere/
├── backend/
│   ├── server.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── tasks.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   └── middleware/
│       └── authMiddleware.js
├── public/
│   ├── css/
│   │   └── styles.css
│   └── js/
│       ├── login.js
│       ├── register.js
│       └── dashboard.js
├── views/
│   ├── login.html
│   ├── register.html
│   └── dashboard.html
├── .env.example
└── README.md
```

## Getting Started

1. **Install Node.js** (LTS) and create a free **MongoDB Atlas** cluster (or use local MongoDB).
2. In a terminal:
   ```bash
   cd backend
   npm init -y
   npm install express mongoose bcrypt jsonwebtoken dotenv cors
   npm install --save-dev nodemon
   ```
3. Copy `.env.example` to `.env` and fill in values.
4. Run the server:
   ```bash
   npm run dev
   # or
   node server.js
   ```
5. Open `http://localhost:3000/register` to create an account, then log in and use the dashboard.

## API (brief)

- `POST /api/auth/register` { name, email, password }
- `POST /api/auth/login` { email, password }
- `GET  /api/auth/me` -> current user (needs `Authorization: Bearer <token>`)

- `GET    /api/tasks` (optional `?search=&page=&limit=&sort=`)
- `POST   /api/tasks` { title, description, dueDate, priority, status }
- `GET    /api/tasks/stats` -> { pending, completed }
- `PUT    /api/tasks/:id`
- `PATCH  /api/tasks/:id/complete`
- `DELETE /api/tasks/:id`

## Notes
- This starter stores the JWT in `localStorage` and sends it as an `Authorization` header.
- For production, prefer HttpOnly cookies and stricter CORS.