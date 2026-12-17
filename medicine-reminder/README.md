# Medicine Reminder Application (MERN)

A web app where each user logs in, adds medicines with date and time, sees in-app reminders and marks medicines as taken.

> For learning purposes only. It is not a medical product and should not be used for real treatment decisions. Use sample data only.

## Features
- Register, login, logout (bcrypt password hashing, JWT)
- Add, view, edit and delete medicines; each user sees only their own
- Dashboard with today's medicines in time order, plus an "All" view
- Reminder banner and labels, refreshed automatically using `useEffect`
- Mark as Taken, protected pages, form validation

## Reminder rules (only for medicines not yet taken)
| Label | Meaning |
|---|---|
| Upcoming | Scheduled time has not arrived |
| Due Now | Time has arrived, up to 30 minutes ago |
| Missed | More than 30 minutes past |

Change `DUE_WINDOW_MINUTES` in `client/src/utils/reminder.js` to adjust this. Each entry is one dose on one date.

## Technologies
MongoDB Atlas, Mongoose, Express, React (Vite), React Router, Node.js, bcrypt, jsonwebtoken, cors, dotenv, plain CSS.

## Folder structure
```
client/  src/{components, pages, utils}, App.jsx, api.js
server/  config, models, middleware, routes, app.js, server.js, seed.js
```

## Setup
Needs Node.js 20.19+ or 22.12+ and a MongoDB Atlas connection string.

**Atlas:** create a free cluster, add a database user, allow your IP under Network Access, and copy the Node.js connection string. Add a database name such as `/medicine_reminder` before the `?`.

**Server**
```bash
cd server
npm install
cp .env.example .env    # Windows: copy .env.example .env
npm run seed            # creates the test login and sample medicines
npm run dev             # http://localhost:5000
```

**Client** (second terminal)
```bash
cd client
npm install
cp .env.example .env    # Windows: copy .env.example .env
npm run dev             # http://localhost:5173
```

## Environment variables
| File | Name |
|---|---|
| server/.env | `PORT`, `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` |
| client/.env | `VITE_API_URL` |

## API endpoints
| Method | URL | Auth | Purpose |
|---|---|---|---|
| POST | /api/auth/register | No | name, email, password |
| POST | /api/auth/login | No | email, password |
| GET | /api/medicines | Yes | list own medicines |
| GET | /api/medicines/:id | Yes | view one |
| POST | /api/medicines | Yes | add |
| PUT | /api/medicines/:id | Yes | edit or mark Taken |
| DELETE | /api/medicines/:id | Yes | delete |

Protected routes need the header `Authorization: Bearer <token>`. Import `postman_collection.json` into Postman; run Register or Login first and the token is saved automatically.

## Test login
After `npm run seed`: `demo@example.com` / `Demo@123`

The seed times are set around the current time in India (IST), so run it shortly before taking screenshots. Running it again resets the demo user's medicines.

## Deployment
1. Push to GitHub (`.gitignore` already excludes `.env` and `node_modules`).
2. **Backend (Render, Web Service):** root directory `server`, build `npm install`, start `npm start`. Add `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`. In Atlas, allow access from `0.0.0.0/0`.
3. **Frontend (Vercel):** root directory `client`, add `VITE_API_URL=https://<your-backend>/api`, deploy.
4. Set `CLIENT_URL` on Render to the Vercel address (no trailing slash) and redeploy.

**Live link:** _add after deploying_
