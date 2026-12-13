<p align="center">
  <img src="client/src/assets/logo.svg" alt="ResolveIt Logo" width="72" height="72" />
</p>

# ResolveIt — Smart Issue & Maintenance Tracking System

> **Report it. Track it. Resolve it.**

ResolveIt is a full-stack MERN (MongoDB, Express.js, React.js, Node.js) SaaS web application designed to centralize facility and maintenance issue reporting for organizations, hostels, offices, and residential communities.

---

## 1. Problem Statement
Many organizations still manage maintenance complaints via phone calls, WhatsApp messages, and informal conversations. This causes:
- Lost or forgotten maintenance complaints
- Delayed resolutions and lack of prioritization
- Poor visibility into ongoing repair status
- No centralized audit trail or accountability

**ResolveIt** eliminates these bottlenecks by providing a unified dashboard to log, categorize, prioritize, filter, and resolve maintenance requests backed by real-time MongoDB analytics.

---

## 2. Key Features
- **Live Analytics Dashboard**: Displays total issues, pending, in-progress, and resolved counts, resolution rate percentage, visual status/priority distribution bars, category breakdown, and the 5 most recent requests fetched dynamically from MongoDB (`GET /api/issues/stats`).
- **Complete Issue CRUD**: Create, view all, view individual details, edit, and delete maintenance issues.
- **Inline Workflow Updates**: Change issue status (`Pending`, `In Progress`, `Resolved`) or priority (`Low`, `Medium`, `High`) directly from the issue table or detail page.
- **Server-Backed Search, Filtering & Sorting**: Search by title, filter by status, priority, and category (`Electrical`, `Plumbing`, `Internet`, `Furniture`, `Cleaning`, `Other`), sort newest or oldest first, and paginate results.
- **Dual-Layer Validation**: Client-side controlled form validation with character counters paired with Express & Mongoose schema validation.
- **Responsive SaaS Interface**: Built with Tailwind CSS for seamless use across desktop, laptop, tablet, and mobile devices.

---

## 3. Technology Stack
- **Frontend**: React 18, Vite, JavaScript (ES6+), Tailwind CSS, React Router DOM v6, Axios, Lucide React
- **Backend**: Node.js, Express.js (ES Modules), REST APIs, Helmet, CORS, dotenv
- **Database**: MongoDB Atlas, Mongoose ODM
- **Deployment**: Vercel (Frontend SPA + Backend Serverless Functions) & MongoDB Atlas

---

## 4. Folder Structure
```text
resolveit/
├── client/                 # React + Vite + Tailwind CSS frontend
│   ├── src/
│   │   ├── assets/
│   │   ├── components/     # layout, dashboard, issues, common
│   │   ├── hooks/          # useIssues custom hook
│   │   ├── pages/          # Dashboard, Issues, Create, Edit, Details, About, 404
│   │   ├── services/       # Axios setup & issueService
│   │   └── utils/          # constants & date formatters
│   └── vercel.json
└── server/                 # Express + Mongoose backend
    ├── api/index.js        # Vercel Serverless Function entry point
    ├── config/db.js        # Cached MongoDB Atlas connection
    ├── controllers/        # issueController.js
    ├── middleware/         # errorMiddleware.js & notFoundMiddleware.js
    ├── models/             # Issue.js Mongoose schema
    ├── routes/             # issueRoutes.js
    ├── tests/              # Automated API test suite
    ├── utils/              # ApiError.js & seed.js
    ├── app.js              # Express app configuration
    ├── server.js           # Local development server
    └── vercel.json
```

---

## 5. Local Installation & Setup

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (or local MongoDB instance)
- Git

### Step 1: Clone the Repository
```bash
git clone https://github.com/krishnagoyal099/ResolveIT.git
cd ResolveIT
```

### Step 2: Backend Setup
```bash
cd server
npm install
cp .env.example .env
```
Update `server/.env` with your MongoDB Atlas connection string:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/resolveit?retryWrites=true&w=majority
CLIENT_URL=http://localhost:5173
```

Seed the database with sample maintenance issues:
```bash
npm run seed
```

Start the backend development server:
```bash
npm run dev
```

### Step 3: Frontend Setup
Open a new terminal window:
```bash
cd client
npm install
cp .env.example .env
```
Ensure `client/.env` contains:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start the Vite development server:
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## 6. REST API Documentation

| Method | Endpoint | Query / Body Parameters | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | None | Health check endpoint |
| `GET` | `/api/issues/stats` | None | Aggregated counts, distributions & recent issues |
| `GET` | `/api/issues` | `search`, `status`, `priority`, `category`, `sort`, `page`, `limit` | List issues with filtering, sorting & pagination |
| `GET` | `/api/issues/:id` | None | Retrieve a single issue by ObjectId |
| `POST` | `/api/issues` | `{ title, description, category, priority, status? }` | Create a new maintenance issue |
| `PUT` | `/api/issues/:id` | `{ title?, description?, category?, priority?, status? }` | Update an existing issue |
| `DELETE` | `/api/issues/:id` | None | Delete an issue by ObjectId |

---

## 7. Running Automated Tests
```bash
cd server
npm test
```

---

## 8. Vercel-Only & MongoDB Atlas Deployment Guide

### Part A: Configure MongoDB Atlas
1. Log in to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a free **M0 Cluster**.
2. Go to **Database Access** -> **Add New Database User** -> create a username and strong password with `Read and write to any database` permissions.
3. Go to **Network Access** -> **Add IP Address** -> select **Allow Access from Anywhere (`0.0.0.0/0`)** so Vercel Serverless Functions (which use dynamic egress IPs) can connect.
4. Click **Connect** -> **Drivers** -> copy your connection string and replace `<password>` with your database user password and set the database name to `resolveit`.

### Part B: Deploy the Backend to Vercel (Serverless Functions)
1. Push your complete repository to GitHub.
2. Log in to [Vercel](https://vercel.com) -> **Add New Project** -> Import your `ResolveIT` GitHub repository.
3. Set **Project Name** to `resolveit-api` and configure **Root Directory** to `server`.
4. Under **Environment Variables**, add:
   - `NODE_ENV` = `production`
   - `MONGODB_URI` = `mongodb+srv://...`
   - `CLIENT_URL` = `*` (update to your exact frontend Vercel URL once deployed)
5. Click **Deploy**. Copy the generated backend domain (e.g., `https://resolveit-api.vercel.app`) and verify `https://resolveit-api.vercel.app/api/health` returns `200 OK`.

### Part C: Deploy the Frontend to Vercel
1. In Vercel, click **Add New Project** -> Import the same `ResolveIT` GitHub repository.
2. Set **Project Name** to `resolveit-client` and configure **Root Directory** to `client`.
3. Framework Preset will auto-detect **Vite**.
4. Under **Environment Variables**, add:
   - `VITE_API_BASE_URL` = `https://<your-backend-vercel-domain>.vercel.app/api`
5. Click **Deploy**.
6. Once deployed, copy the frontend URL (e.g., `https://resolveit-client.vercel.app`), return to your `resolveit-api` Vercel project settings -> **Environment Variables**, set `CLIENT_URL` to `https://resolveit-client.vercel.app`, and redeploy the backend.

---

## 9. Code0 AI Development Experience (VS Code Extension)
> **Extension Reference**: [Code0 on VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=frigga.code0)

### Activity 1: Understanding the Application Architecture
- **Objective**: Validate separation of concerns between the React SPA, Express REST API, and Vercel Serverless entry point.
- **Example Code0 Prompt**:
  > *"Review `server/app.js`, `server/server.js`, and `server/api/index.js`. Explain how separating the Express configuration from `app.listen()` enables zero-downtime deployment on Vercel Serverless Functions while preserving local development."*
- **What I Independently Verified**: Verified that `server/api/index.js` exports `app` directly without binding a port, and confirmed `server/vercel.json` rewrites all routes to `/api/index.js`.
- **Final Result**: Clean dual-mode Express architecture supporting both `npm run dev` locally and serverless execution on Vercel.

### Activity 2: Developing React Components
- **Objective**: Build accessible, controlled form and filter components in React using Tailwind CSS.
- **Example Code0 Prompt**:
  > *"Inspect `client/src/components/issues/IssueForm.jsx` and suggest edge-case improvements for synchronous field-level validation on `title` (5–120 chars) and `description` (10–2000 chars) so they match the Mongoose schema constraints."*
- **What I Independently Verified**: Fixed `initialValues` object reference stability in `IssueForm.jsx` and tested submitting whitespace-only and boundary-length strings in the browser form to confirm error messages render accurately.
- **Final Result**: `IssueForm.jsx` enforces identical validation rules on the client as `Issue.js` enforces on the server.

### Activity 3: Creating Express REST APIs
- **Objective**: Design RESTful endpoints with search, filtering, sorting, and pagination in `issueController.js`.
- **Example Code0 Prompt**:
  > *"Analyze `getIssues` in `server/controllers/issueController.js`. Verify that user search strings are escaped against ReDoS/regex injection before constructing the MongoDB `$regex` query."*
- **What I Independently Verified**: Verified query parameter sanitization and tested `GET /api/issues` responses.
- **Final Result**: Safe, parameterized search and filter queries with pagination metadata.

### Activity 4: Integrating MongoDB and Mongoose
- **Objective**: Implement serverless connection caching and single-round-trip dashboard aggregations.
- **Example Code0 Prompt**:
  > *"Review `server/config/db.js` and the `$facet` aggregation pipeline in `getIssueStats`. Explain how caching the connection promise on `global.mongoose` prevents connection pool exhaustion in serverless environments."*
- **What I Independently Verified**: Checked `mongoose.connection.readyState` across consecutive API requests and verified all dashboard counters match actual collection documents.
- **Final Result**: Reliable MongoDB Atlas connection management and real-time `$facet` dashboard metrics.

### Activity 5: Debugging, Testing, and Refactoring
- **Objective**: Write automated API tests and verify route precedence in Express.
- **Example Code0 Prompt**:
  > *"Check `server/routes/issueRoutes.js` and `server/tests/issue.test.js`. Confirm why `GET /stats` must be declared before `GET /:id` and generate additional test cases for malformed ObjectIds."*
- **What I Independently Verified**: Executed `npm test` (6/6 passing) and `npx vitest run tests/issue.integration.test.js` (20/20 passing) in `server/`.
- **Final Result**: All routes resolve unambiguously and return consistent HTTP status codes (`200`, `201`, `400`, `404`, `500`).

---

## 10. Screenshots

### Live Analytics Dashboard
![Operations Dashboard](docs/screenshots/dashboard.jpg)

### Controlled Issue Reporting Form
![Report a Maintenance Issue](docs/screenshots/create-issue.png)

---

## 11. Known Limitations & Future Improvements
- **Current Limitations**:
  - Public workspace access (no role-based login required in v1.0 assessment scope).
  - Image attachments for maintenance issues are not yet stored.
- **Future Improvements**:
  - Add JWT authentication with Resident, Technician, and Admin roles.
  - Integrate Cloudinary/S3 photo uploads for visual maintenance evidence.
  - Add email/webhook notifications when an issue transitions to `Resolved`.
