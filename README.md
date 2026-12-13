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

## 8. Code0 AI Development Experience

Code0 (VS Code Extension) was used throughout development to speed up architecture review, debugging, and verification:

1. **Application Architecture**: Validated the separation between `server/app.js`, `server/server.js`, and `server/api/index.js` for both local development and Vercel Serverless deployment. ([Proof](docs/proofs/proof-1-architecture.jpg))
2. **React Form Debugging**: Fixed `IssueForm.jsx` where an inline default `initialValues` object reset form state on every keystroke, and aligned client-side validation with Mongoose schema constraints. ([Proof](docs/proofs/proof-2-react-form.jpg))
3. **Express REST APIs**: Verified search regex escaping, query filtering, sorting, and pagination in `server/controllers/issueController.js`. ([Proof 1](docs/proofs/proof-3-rest-api-1.png) | [Proof 2](docs/proofs/proof-4-rest-api-2.jpg))
4. **MongoDB & Mongoose Integration**: Reviewed serverless connection caching in `server/config/db.js` and `$facet` aggregation in `getIssueStats`. ([Proof](docs/proofs/proof-5-mongodb.jpg))
5. **Testing & CI**: Verified Express route ordering (`/stats` before `/:id`), ran Vitest unit and MongoDB integration suites, and configured `.github/workflows/ci.yml`. ([Proof 1](docs/proofs/proof-6-testing-1.png) | [Proof 2](docs/proofs/proof-7-testing-2.jpg))

---

## 9. Screenshots

### Live Analytics Dashboard
![Operations Dashboard](docs/screenshots/dashboard.jpg)

### Controlled Issue Reporting Form
![Report a Maintenance Issue](docs/screenshots/create-issue.png)

---

## 10. Known Limitations & Future Improvements
- **Current Limitations**:
  - Public workspace access (no role-based login required in v1.0 assessment scope).
  - Image attachments for maintenance issues are not yet stored.
- **Future Improvements**:
  - Add JWT authentication with Resident, Technician, and Admin roles.
  - Integrate Cloudinary/S3 photo uploads for visual maintenance evidence.
  - Add email/webhook notifications when an issue transitions to `Resolved`.
