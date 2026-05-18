# GigFlow – Smart Leads Dashboard

Full-stack MERN + TypeScript lead management dashboard for the ServiceHive internship assignment.

This B2B-style CRM dashboard demonstrates a robust implementation of modern B2B SaaS architecture, featuring Role-Based Access Control (RBAC), strict type safety, real-time metrics, dynamic filtering with server-side pagination, structured validation, and containerized deployment.

---

## 📸 Screenshots

Here are relative preview links to key interfaces of the dashboard:
*   **Dashboard Analytics**: [docs/screenshots/dashboard_preview.png](docs/screenshots/dashboard_preview.png)
*   **Leads Management Directory**: [docs/screenshots/leads_directory.png](docs/screenshots/leads_directory.png)
*   **Prospect Creation Modal**: [docs/screenshots/create_lead_modal.png](docs/screenshots/create_lead_modal.png)

---

## ✨ Features

*   **JWT Session Authentication** — Stateless token sessions with automatic HTTP interceptors for standard client redirection on token expiry.
*   **Role-Based Access Control (RBAC)** — Secure access paths isolating `ADMIN` and `SALES` scopes at both database layer and front-end route barriers.
*   **Lead CRUD Operations** — Complete creation, read, update, and soft deletion of lead entities with slide-out side drawers for detailed view.
*   **Multi-Criteria Compound Filtering** — Combine status, source, and search queries with oldest/latest sorting in a single database aggregation query.
*   **Backend Pagination** — High-performance `skip` + `limit` indexing capped strictly at 10 items per page with complete pagination metadata response.
*   **Debounced Search** — Front-end search throttle of 300ms preventing backend query hammering during user text input.
*   **CSV Data Stream Export** — On-the-fly escaped CSV formatting, adhering strictly to active filter selections and active RBAC boundaries.
*   **Dashboard Statistics** — Live aggregations reporting conversions, pipelines, and representative performance indexes.
*   **User Directory** — Exclusively accessible by the `ADMIN` role for managing and auditing active user profiles.
*   **Theme Engine** — Native persistent light and B2B graphite-dark mode toggles stored locally.
*   **Loading, Empty, & Error UI states** — Reusable stateful skeletal tables, illustration layouts, and failure recovery components.
*   **Strict Form Validations** — Client-side schemas powered by Zod and React Hook Form resolvers, backed by API request validators.

---

## 🛠️ Technology Stack

### Frontend
*   **Core**: React 18, TypeScript, Vite
*   **Styling**: TailwindCSS
*   **Routing**: React Router DOM (v6)
*   **State Management**: Zustand
*   **Data Querying & Cache**: TanStack React Query (v5)
*   **Forms & Validation**: React Hook Form, Zod
*   **Icons**: Lucide React
*   **HTTP Client**: Axios

### Backend
*   **Core**: Node.js, Express.js, TypeScript
*   **Database**: MongoDB, Mongoose ODM
*   **Security**: Helmet, bcryptjs, CORS headers
*   **Authentication**: JSON Web Tokens (JWT)
*   **Validation**: Zod Schemas
*   **API Specs**: Swagger, OpenAPI 3.0

---

## 📂 Project Structure

```text
ServiceHive-Assingment/
├── backend/
│   ├── src/
│   │   ├── config/              # DB config & dynamic environment validator
│   │   ├── constants/           # Core roles, sources, status definitions
│   │   ├── controllers/         # Express endpoint request controllers
│   │   ├── middleware/          # JWT authenticators, RBAC checkers, Zod validators
│   │   ├── models/              # Mongoose DB schema definitions
│   │   ├── routes/              # Modularized Express router mappings
│   │   ├── schemas/             # Input Zod schemas for auth and leads
│   │   ├── seed/                # DB seeding script (creates Admin, Sales, & leads)
│   │   ├── services/            # Core business logic handlers
│   │   ├── types/               # Common TypeScript interface definitions
│   │   ├── utils/               # HTTP ApiError helpers and CSV builders
│   │   ├── app.ts               # Express App definition
│   │   └── server.ts            # Server bootstrapper
│   ├── .env.example             # Example environment file template
│   ├── tsconfig.json            # TypeScript configuration options
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/                 # Axios clients and query hook endpoints
│   │   ├── components/
│   │   │   ├── auth/            # ProtectedRoute and RoleRoute path guards
│   │   │   ├── layout/          # Topbar, Sidebars, Layout grids
│   │   │   ├── leads/           # Tables, Filterbars, Drawers, Forms
│   │   │   └── ui/              # Buttons, Cards, Inputs, Modals, Spinners
│   │   ├── constants/           # Common front-end constants
│   │   ├── hooks/               # Custom query states, debouncers, toast alerts
│   │   ├── store/               # Zustand global session & theme states
│   │   ├── types/               # Standard client TypeScript interfaces
│   │   ├── App.tsx              # Root component & Route definitions
│   │   ├── index.css            # Custom CSS and Tailwind utilities
│   │   └── main.tsx             # Application entrypoint
│   ├── .env.example             # Client environment file template
│   ├── index.html               # Main HTML shell
│   ├── postcss.config.js        # PostCSS configuration
│   ├── tailwind.config.ts       # Tailwind CSS configurations
│   ├── tsconfig.json            # Client TS compiler options
│   ├── vite.config.ts           # Vite builder settings
│   └── package.json
├── docs/
│   └── screenshots/             # Relative interface image preview files
├── docker-compose.yml           # Multi-container orchestration configurations
└── .gitignore                   # Safe Git patterns list
```

---

## 🔑 Demo Credentials

Test accounts seeded natively during setup:

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@gigflow.com` | `Admin@123456` |
| **Sales Rep** | `sales@gigflow.com` | `Sales@123456` |

---

## 💻 Local Quick Start

### Prerequisites
*   Node.js (v18 or higher)
*   MongoDB (running locally on port `27017`)
*   npm or yarn

### 1. Backend Setup
1.  Navigate into the `backend/` directory:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Configure variables using the example template:
    ```bash
    cp .env.example .env
    ```
4.  Seed the local database:
    ```bash
    npm run seed
    ```
5.  Start the development server:
    ```bash
    npm run dev
    ```
    *The API will start locally on `http://localhost:5050`.*

### 2. Frontend Setup
1.  In a new terminal window, navigate into the `frontend/` directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Configure client variables using the template:
    ```bash
    cp .env.example .env
    ```
4.  Start the development client:
    ```bash
    npm run dev
    ```
    *The client interface will open locally on `http://localhost:5173`.*

---

## 🛠️ Build Commands

Ensure all TypeScript constraints compile perfectly:

*   **Compile Backend TypeScript**:
    ```bash
    cd backend
    npm run build
    ```
*   **Bundle Frontend Client**:
    ```bash
    cd frontend
    npm run build
    ```

---

## 🐳 Docker Container Orchestration

To run the entire stack (Database, API, and Client) inside optimized, isolated containers using a single command:

1.  From the project root where `docker-compose.yml` resides, execute:
    ```bash
    docker compose up --build
    ```
2.  Once the containers are active and healthy, seed the database container:
    ```bash
    docker exec -it gigflow_backend npm run seed
    ```

### Container Endpoints:
*   **Frontend Client**: `http://localhost:8080` (Served by Nginx proxy)
*   **Backend API Gateway**: `http://localhost:5050`
*   **API Interactive Documentation**: `http://localhost:5050/api/docs`

---

## 📑 API Endpoints Summary

### Authentication Routes
*   `POST /api/auth/register` — Register a new Sales Representative.
*   `POST /api/auth/login` — Authenticate credentials and retrieve a secure JWT.
*   `GET /api/auth/me` — Retrieve active profile details (stateless verification).

### Leads Pipeline Routes
*   `GET /api/leads` — Query paginated leads (Supports joint filtering and RBAC constraints).
*   `POST /api/leads` — Create a prospect lead (Sales rep forced to self-ownership).
*   `GET /api/leads/:id` — Retrieve lead details.
*   `PATCH /api/leads/:id` — Update lead characteristics.
*   `DELETE /api/leads/:id` — Delete lead record.
*   `GET /api/leads/export/csv` — Stream dynamic leads CSV file.

### Dashboard Stats Routes
*   `GET /api/dashboard/stats` — Retrieve conversion rates, pipelines, and rep metrics.

### Administrative User Directory Routes
*   `GET /api/users` — Fetch all active registered users (Requires `ADMIN` role).

---

## 🛡️ Role-Based Access Control (RBAC) Mechanics

The database and UI layers coordinate boundaries to prevent cross-profile escalations:

### Admin Scope
*   Accesses **all leads** registered globally.
*   Can view and manage the global **User Directory** (`/users`).
*   Has full control to **assign or transfer owners** of any prospect lead during creation/editing.

### Sales Representative Scope
*   Isolated strictly to **owned leads only**; cannot fetch, update, delete, or read leads assigned to other representatives.
*   The **User Directory** is fully blocked (returns `403 Forbidden` from API).
*   During creation, the representative's identity is **forced to self-ownership** by the API, blocking sales reps from creating leads for other members.

---

## 🌐 Production Deployment Steps

### Backend Deployment (e.g., Render)
1.  Create a Web Service on your hosting provider, linking your Git repository.
2.  Set the Root Directory to `backend/`.
3.  Set the Build Command to `npm run build` and Start Command to `npm start`.
4.  Configure environment variables in the provider dashboard:
    *   `PORT` = `10000` (Assigned by the host)
    *   `NODE_ENV` = `production`
    *   `MONGO_URI` = **Your MongoDB Atlas Connection String**
    *   `JWT_SECRET` = **A secure custom secret string**
    *   `JWT_EXPIRES_IN` = `7d`
    *   `CORS_ORIGIN` = **Your Live Frontend Vercel URL**

### Frontend Deployment (Vercel)
1.  Import your Git repository in Vercel.
2.  Set the Framework Preset to **Vite** and Root Directory to `frontend/`.
3.  Configure Environment Variables:
    *   `VITE_API_BASE_URL` = **Your live Backend Render API gateway URL** (e.g. `https://api.example.com/api`)
4.  Deploy! Vercel handles SPA router rewrites natively.

*Live URLs:*
*   **Live Frontend**: To be added after deployment
*   **Live Backend/API**: To be added after deployment
