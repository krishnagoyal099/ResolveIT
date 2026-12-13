<p align="center">
  <img src="client/src/assets/logo.svg" alt="ResolveIt Logo" width="72" height="72" />
</p>

# ResolveIt

**Report it. Track it. Resolve it.**

ResolveIt is a full-stack maintenance and issue tracking web application built with React, Vite, Tailwind CSS, Express, and MongoDB. It enables teams and facility managers to report maintenance issues, track resolution progress, filter and prioritize work, and monitor operational metrics from a centralized dashboard.

---

## Features and Functionality

- **Analytics Dashboard**: Displays KPI summary cards, recent maintenance issues, and status/priority breakdowns.
- **Issue Directory**: Master issue list with search, category/priority/status filtering, sorting, and pagination.
- **Create & Edit Issues**: Validated forms for submitting new maintenance requests and updating existing ones.
- **Issue Details & Quick Actions**: Detailed view for inspecting an issue, updating its status (`Pending`, `In Progress`, `Resolved`), or deleting it with a confirmation dialog.
- **RESTful API**: Express backend with structured error handling, Mongoose schema validation, MongoDB aggregation, and health-check endpoints.
- **Automated Testing & CI**: Unit tests (Vitest + Supertest), MongoDB integration tests, and a GitHub Actions CI pipeline.

---

## Technologies Used

- **Frontend**: React, React Router, Vite, Tailwind CSS, Axios, Lucide React
- **Backend**: Node.js, Express, Mongoose, MongoDB, Helmet, CORS
- **Testing & CI**: Vitest, Supertest, GitHub Actions (with MongoDB 7.0 service container)
- **Deployment**: Vercel (frontend SPA + serverless backend configuration)

---

## Application Architecture

```text
ResolveIT/
├── .github/workflows/ci.yml   # CI pipeline (backend unit + MongoDB integration + frontend build)
├── client/                    # React + Vite + Tailwind CSS frontend
│   ├── src/
│   │   ├── components/        # Reusable UI, layout, dashboard, and issue components
│   │   ├── hooks/             # Custom hooks (useIssues)
│   │   ├── pages/             # Route pages (Dashboard, Issues, CreateIssue, EditIssue, IssueDetails, About, NotFound)
│   │   ├── services/          # Axios instance and API service layer
│   │   └── utils/             # Constants and date formatting helpers
│   └── vercel.json            # SPA rewrite rules
└── server/                    # Express + Mongoose backend
    ├── api/index.js           # Vercel serverless entry point
    ├── config/db.js           # Cached MongoDB connection
    ├── controllers/           # Route handlers & aggregation logic
    ├── middleware/            # Error & 404 handlers
    ├── models/                # Mongoose Issue schema
    ├── routes/                # Express API routes
    ├── seed/                  # Database seeder
    ├── tests/                 # Unit & integration test suites
    └── server.js              # Local development server
```

---

## Setup and Installation Instructions

### Prerequisites

- Node.js (v18+ or v20+)
- npm
- MongoDB (local instance or MongoDB Atlas connection string)

### 1. Clone the Repository

```bash
git clone https://github.com/krishnagoyal099/ResolveIT.git
cd ResolveIT
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in `server/` based on `server/.env.example`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/resolveit
CLIENT_URL=http://localhost:5173
```

### 3. Frontend Setup

```bash
cd ../client
npm install
```

Create a `.env` file in `client/` based on `client/.env.example`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## Instructions to Run the Application

### Run the Backend Server

```bash
cd server
npm run dev
```

### Run the Frontend Development Server

```bash
cd client
npm run dev
```

Open `http://localhost:5173` in your browser.

### Run Tests & Build Verification

```bash
# Backend unit tests
cd server
npm test

# Backend MongoDB integration tests
npm run test:integration

# Frontend production build
cd ../client
npm run build
```

---

## Screenshots / Demonstration

### Operations Dashboard
![Operations Dashboard](docs/screenshots/dashboard.jpg)

### Report a Maintenance Issue
![Report a Maintenance Issue](docs/screenshots/create-issue.png)

---

## AI Development Experience (Code0)

Code0 was used as an AI pair-programming assistant throughout the development and debugging lifecycle of ResolveIt. Instead of manually wiring boilerplate or hunting down build/configuration issues alone, Code0 accelerated iteration while keeping the codebase structured and verified.

### Specific Tasks Where Code0 Was Used

1. **Scaffolding & Project Organization**: Generated the initial directory layout for the `client/` and `server/` workspaces and cleaned up duplicate/unused skeleton directories.
2. **Debugging the Frontend Blank Screen**: Diagnosed why the Vite build only transformed 3 modules, populated the missing `client/src/main.jsx` entry point, removed stray markdown from `client/src/App.jsx`, and renamed `NotFound.js` to `NotFound.jsx` so JSX compiled cleanly.
3. **CI/CD Pipeline Setup**: Created `.github/workflows/ci.yml` to automate backend unit tests, MongoDB 7.0 integration tests, and frontend Vite production builds on every push and pull request.
4. **Repository Hygiene & Git Workflow**: Configured `.gitignore` for Node.js, Vite, and environment files, initialized the repository, and pushed clean commits to GitHub.
5. **Test & Build Verification**: Executed Vitest unit/integration suites and `vite build` checks to verify that all endpoints and frontend bundles worked without regressions.
