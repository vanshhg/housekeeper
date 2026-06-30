# HouseKeeper Management System

A full-stack platform connecting domestic workers with clients. Built with **React (Vite)** frontend and **Node.js + Express + MongoDB** backend.

## Features

- **3 Roles:** Worker, Client, Admin
- Worker registration with **OTP verification**
- Role-based dashboards with protected routes
- Lead management (accept/reject/pay)
- ₹99 payment flow on lead acceptance
- Profile management for all roles
- Admin analytics, user management, and revenue tracking

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React 18, Vite, React Router, Axios |
| Backend  | Node.js, Express, MongoDB, Mongoose |
| Auth     | JWT, bcrypt, OTP (console in dev)   |

## Prerequisites

- Node.js 18+
- MongoDB running locally (or MongoDB Atlas URI)

## Setup

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env   # or use the included .env
npm run seed           # creates admin user
npm run dev
```

Backend runs at `http://localhost:5000`

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:3000` (proxies `/api` to backend)

## Default Admin Credentials

| Field    | Value                    |
|----------|--------------------------|
| Email    | admin@housekeeper.com    |
| Phone    | 9999999999               |
| Password | Admin@123                |

## OTP (Development)

After worker registration, OTP is printed in the **backend terminal**:

```
[OTP] Phone: 9876543210 | OTP: 123456 | Expires in 10 min
```

## User Flows

### Worker
1. Register → OTP verify → Dashboard
2. View leads → Accept → Pay ₹99 → Lead completed

### Client
1. Register (select service category) → Dashboard
2. Browse workers → Send request → Track status

### Admin
1. Login at `/admin/login`
2. Manage workers/clients, view leads and revenue

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/worker/register` | Worker signup |
| POST | `/api/auth/client/register` | Client signup |
| POST | `/api/auth/login` | Login (phone or email for admin) |
| POST | `/api/auth/otp/verify` | Verify worker OTP |
| GET | `/api/worker/dashboard` | Worker leads & stats |
| POST | `/api/client/requests` | Send lead request |
| POST | `/api/payments/process` | Pay ₹99 for lead |
| GET | `/api/admin/dashboard` | Admin analytics |

## Project Structure

```
Housekeeper/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── server.js
├── frontend/
│   └── src/
│       ├── pages/
│       ├── components/
│       └── services/
└── README.md
```

## License

MIT
