# JanNigrani — Public Road Transparency Platform

**JanNigrani** is a full-stack web application built for tracking public road construction projects across Maharashtra, inspired by the **Right to Information (RTI) Act, 2005**. It helps citizens view sanctioned budgets, released treasury funds, reported expenditure, contractor details, construction progress, and submit feedback linked to specific road project IDs.

---

## Problem Statement

Public road works often lack a single, citizen-friendly interface where residents can easily check:
- How much budget was approved vs. how much money was actually released and spent
- Which department and contractor are responsible for a road stretch
- Current physical progress, timeline milestones, and site photos
- How to report potholes, delays, or drainage issues and track department responses

JanNigrani brings all of this information together in a clean, searchable portal backed by a Node.js + Express REST API and a relational SQL database.

---

## Key Features

- **Home & Quick Search:** Overview statistics and instant search across Maharashtra road projects by name, location, or district.
- **Financial Dashboard:** Interactive Recharts visualizations showing Approved Budget vs. Reported Expenditure, Project Status Distribution, and Monthly Cashflow Trends.
- **Road Projects Registry:** Searchable and filterable list (Cards and Table views) by district, department, and status, plus CSV export.
- **Project Details Page:** Complete breakdown of approved/released/spent funds, physical progress bar, timeline milestones, construction photos, RTI document summaries, and citizen feedback for that road.
- **Money Tracker:** Compares Approved Cost, Amount Released, Reported Expenditure, and Unspent Released Funds both overall and per project.
- **Citizen Feedback Portal:** Citizens can submit road observations with severity and landmark details, receive a tracking ID (`JN-FB-YYYY-XXXX`), and view status updates.
- **RTI Guide:** Educational guide explaining what road records citizens can request under the RTI Act, 2005 and links to official government portals.
- **Role-Based Authentication & Admin Portal:** Separate Citizen and Admin login/registration using `bcryptjs` password hashing and JWT tokens. Admins can add, edit, or delete road projects, upload site photos, and update citizen observation statuses.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Frontend** | React 19, Vite, React Router, Tailwind CSS v4, Recharts, Lucide React |
| **Backend** | Node.js, Express, `bcryptjs`, `jsonwebtoken`, CORS |
| **Database** | SQLite (`node:sqlite` for local development) & PostgreSQL (`pg` via `DATABASE_URL` for cloud deployment) |
| **Deployment** | Vercel (Static Frontend + Serverless API) / Docker |

---

## Folder Structure

```text
JanNigarani/
├── api/
│   └── index.js             # Vercel serverless entry point
├── public/
│   └── favicon.svg
├── server/
│   ├── app.js               # Express routes (/api/auth, /api/projects, /api/feedback, /api/analytics)
│   ├── auth.js              # Password hashing (bcryptjs) & JWT token helpers
│   ├── db.js                # Database connection, table setup, and initial seeding
│   ├── index.js             # Local Node server entry point
│   └── seedData.js          # Initial Maharashtra road projects & trends data
├── src/
│   ├── components/          # Navbar, Footer, ProjectCard, StatCard, StatusBadge, SmartImage
│   ├── data/                # Shared status and photo preset constants
│   ├── pages/               # Home, Dashboard, Projects, ProjectDetails, MoneyTracker, Feedback, RTI, Auth, Admin
│   ├── utils/               # API helper, session storage, INR/date formatters
│   ├── App.jsx              # Main router and app state
│   └── main.jsx
├── .env.example             # Sample environment variables
├── Dockerfile               # Container setup for full-stack deployment
├── package.json
├── vercel.json              # Vercel build and API rewrite configuration
└── vite.config.js           # Vite config with /api proxy for local dev
```

---

## Database Schema

The backend automatically creates and seeds four relational tables on startup:
1. **`users`** — Stores citizen and admin accounts (`id`, `name`, `email`, `password_hash`, `role`, `department`, `created_at`).
2. **`projects`** — Stores road project details, financial figures, status, progress, photos, timeline, and documents.
3. **`feedback`** — Stores citizen observations linked to `project_id` with tracking `reference_no`, `status`, and `admin_note`.
4. **`monthly_trends`** — Stores monthly released vs. expenditure data for dashboard charts.

---

## Main API Endpoints

| Method | Endpoint | Description | Access |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Check server and database status | Public |
| `POST` | `/api/auth/register` | Register a Citizen or Admin account | Public |
| `POST` | `/api/auth/login` | Sign in and receive JWT token | Public |
| `GET` | `/api/auth/me` | Verify current logged-in user | Authenticated |
| `GET` | `/api/projects` | Get all road projects | Public |
| `GET` | `/api/projects/:id` | Get single project + its feedback | Public |
| `POST` | `/api/projects` | Add a new road project | Admin |
| `PUT` | `/api/projects/:id` | Update project details/budgets | Admin |
| `DELETE` | `/api/projects/:id` | Delete a road project | Admin |
| `POST` | `/api/projects/:id/photos` | Attach a construction photo | Admin |
| `GET` | `/api/feedback` | List all citizen observations | Public |
| `POST` | `/api/feedback` | Submit a new observation | Public |
| `PATCH` | `/api/feedback/:id` | Update observation status & note | Admin |
| `GET` | `/api/analytics` | Get monthly expenditure trends | Public |

---

## How to Run Locally

### 1. Install Dependencies
```bash
npm install
```

### 2. Run in Development Mode (Frontend + Backend)
Open two terminals in the project folder:

**Terminal 1 (Backend API on port 5000):**
```bash
npm run server
```

**Terminal 2 (React Frontend on port 5173):**
```bash
npm run dev
```

Open `http://localhost:5173` in your browser. Vite automatically proxies `/api/*` requests to `http://localhost:5000`.

### 3. Run Production Build Locally
```bash
npm run build
npm start
```
Then open `http://localhost:5000`.

---

## Default Seeded Accounts

- **Admin Account:** `admin@jannigrani.in` / `Admin@2026`
- **Citizen Account:** `aarav.deshmukh@jannigrani.in` / `Citizen@2026`

*(You can also register new Citizen or Admin accounts directly from the `/register` page.)*

---

## Deployment (Vercel)

1. Push the repository or deploy using Vercel.
2. Add environment variables in Vercel Project Settings:
   - `JWT_SECRET` — any strong secret string
   - `DATABASE_URL` — PostgreSQL connection string (e.g., from Neon or Supabase) for persistent cloud storage
3. `vercel.json` automatically builds the Vite frontend into `dist/` and routes `/api/*` requests to `api/index.js`.
