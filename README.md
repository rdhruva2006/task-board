# Task Board — MEAN Stack CRUD App

A small task management app built with **Angular (frontend)**, **Node.js + Express (backend)**, and **MongoDB (database)**, with basic JWT authentication, built for the Binaried technical assignment.

## Features
- Login with a demo user (JWT-based auth)
- Create, read, update, and delete tasks
- Task status (To do / In progress / Done) and due dates
- Responsive UI, protected routes (route guard redirects to login if not authenticated)

## Setup Instructions

### 1. Backend
```bash
cd backend
cp .env.example .env    # fill in your own MONGO_URI and JWT_SECRET
npm install
npm run dev              # or: npm start
```
Runs on `http://localhost:5000`.

### 2. Frontend
```bash
cd frontend
npm install
ng serve
```
Runs on `http://localhost:4200`. Update `src/environments/environment.ts` if your backend runs on a different URL.

### 3. Demo login
- Username: `admin`
- Password: `admin123`
(configurable in `backend/.env`)

## AI Tools Used
- **Antigravity** — used to scaffold the initial Angular component structure and Express route boilerplate from detailed prompts.
- **Claude** — used to debug service/interceptor wiring, review the auth flow end-to-end, and write this README.

## Where AI Helped
- Generating repetitive boilerplate (CRUD route handlers, Angular component skeletons, CSS for the card layout).
- Catching a couple of early mistakes: forgetting to register the HTTP interceptor in `app.config.ts`, and a mismatch between the Mongoose schema field names and what the frontend form was sending.

## What I Implemented / Understood Myself
- The overall auth flow: JWT issued on login, stored client-side, attached via an interceptor, verified server-side via middleware before hitting any task route.
- The route guard logic that redirects unauthenticated users to `/login`.
- Decided to keep auth "dummy" (single hardcoded demo user via `.env`) per the assignment's note that basic/dummy login is acceptable, rather than over-building a full user/registration system that wasn't asked for.

## Challenges Faced
- Angular was new to me for this assignment — mainly picked up standalone components (Angular 17 default, no `NgModule`) and functional interceptors/guards instead of the older class-based patterns.
- Getting the interceptor to actually attach the token to every request required registering it explicitly in `provideHttpClient(withInterceptors([...]))` — easy to miss since Angular doesn't error loudly if you forget.
- The trickiest issue was a MongoDB Atlas connection failure — Node kept throwing querySrv ECONNREFUSED even though the connection string and Atlas config were correct. I debugged it systematically: checked the env vars, re-verified the Atlas IP whitelist and DB user, then used nslookup and Node's dns.resolveSrv() to isolate the problem to DNS — the system resolver was refusing SRV queries. Pointing Node's DNS resolution at Google's public DNS (8.8.8.8) fixed it.

## If I Had More Time
- Real user registration + password hashing (bcrypt is already in `package.json`, just not wired up since a single demo user was in scope).
- Form validation feedback in the UI (currently just a required `title` field).
- Filtering/sorting tasks by status or due date, and pagination for large task lists.
- Unit tests for the Express routes and Angular services.
