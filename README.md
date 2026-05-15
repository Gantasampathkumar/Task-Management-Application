# TaskFlow - Task Management Application

TaskFlow is a production-ready full-stack task management app with JWT authentication, MongoDB persistence, task CRUD, search/filtering, pagination, dashboard statistics, responsive UI, dark mode, toast notifications, and Socket.IO hooks for live updates.

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, React Router DOM, Axios, Context API, Framer Motion, React Hook Form, React Toastify, Socket.IO Client, Lucide React
- Backend: Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs, dotenv, CORS, express-validator, Socket.IO
- Database: MongoDB Atlas or local MongoDB

## Features

- User registration, login, logout, protected routes, persistent localStorage session
- Password hashing with bcrypt and JWT API protection
- Create, view, edit, delete, and update task status
- Task fields: title, description, priority, status, due date, category, user owner, timestamps
- Dashboard with totals, completion rate, status breakdown, high-priority count, and recent activity
- Search by title, filter by status/priority/category, sort by newest/due date/priority
- Responsive SaaS-style UI with sidebar, top navbar, dark/light mode, skeleton loaders, empty states, confirmation modals, and toasts
- Socket.IO event wiring for real-time task create/update/delete synchronization

## Project Structure

```text
backend/
  config/
  controllers/
  middleware/
  models/
  routes/
  utils/
  server.js
frontend/
  src/
    components/
    context/
    hooks/
    pages/
    services/
    utils/
```

## Environment Variables

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster0.mongodb.net/taskflow?retryWrites=true&w=majority
JWT_SECRET=replace_with_a_long_random_secret
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

Create `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

## Installation

```bash
cd backend
npm install

cd ../frontend
npm install
```

## Run Locally

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend:

```bash
cd frontend
npm run dev
```

Open `http://localhost:5173`.

## API Endpoints

Auth:

- `POST /api/auth/register` - create account
- `POST /api/auth/login` - login and receive JWT
- `GET /api/auth/profile` - get current user profile
- `POST /api/auth/logout` - logout response

Tasks:

- `GET /api/tasks` - list tasks with `search`, `status`, `priority`, `category`, `sortBy`, `page`, `limit`
- `POST /api/tasks` - create task
- `GET /api/tasks/:id` - get one task
- `PUT /api/tasks/:id` - update task
- `DELETE /api/tasks/:id` - delete task
- `GET /api/tasks/stats` - dashboard statistics

All task routes require:

```http
Authorization: Bearer <jwt>
```

## Deployment

Frontend on Vercel or Netlify:

1. Set root directory to `frontend`.
2. Build command: `npm run build`.
3. Publish directory: `dist`.
4. Add `VITE_API_URL=https://your-backend-url/api`.

Backend on Render or Railway:

1. Set root directory to `backend`.
2. Start command: `npm start`.
3. Add `PORT`, `MONGO_URI`, `JWT_SECRET`, `NODE_ENV=production`, and `CORS_ORIGIN=https://your-frontend-url`.

Database on MongoDB Atlas:

1. Create a cluster and database user.
2. Allow access from your deployment host.
3. Copy the connection string into `MONGO_URI`.

## Production Notes

- Use a long random `JWT_SECRET`.
- Restrict `CORS_ORIGIN` to your deployed frontend URL.
- Keep `.env` files out of version control.
- Use MongoDB Atlas backups for production data.
