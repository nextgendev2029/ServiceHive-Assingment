# GigFlow – Smart Leads Dashboard

Full-stack MERN + TypeScript lead management dashboard built for the ServiceHive internship assignment.

---

## 🔗 Project Links

| Resource | URL |
| :--- | :--- |
| **Live Frontend** | [service-hive-assingment.vercel.app](https://service-hive-assingment.vercel.app/) |
| **Live Backend / API** | [gigflow-backend-ls48.onrender.com](https://gigflow-backend-ls48.onrender.com/) |
| **API Documentation** | [gigflow-backend-ls48.onrender.com/api/docs](https://gigflow-backend-ls48.onrender.com/api/docs) |

---

## 📸 Preview

### Dashboard
![Dashboard preview](docs/screenshots/dashboard_preview.png)

### Leads Directory
![Leads directory](docs/screenshots/leads_directory.png)

### Create Lead Modal
![Create lead modal](docs/screenshots/create_lead_modal.png)

### Lead Details
![Lead details drawer](docs/screenshots/lead_details_drawer.png)

---

## ✨ Features

- JWT authentication (Register / Login / Me)
- Protected routes with auth middleware
- Role-Based Access Control — Admin and Sales User
- Lead CRUD (create, read, update, delete)
- Single lead details drawer
- Filter by status and source
- Search by name or email
- Sort by latest / oldest
- Multiple filters work together
- Backend pagination with limit 10 per page
- Debounced search (300ms)
- CSV export respecting active filters and RBAC
- Dashboard statistics and metrics
- Admin-only users directory
- Loading, empty, and error states
- Form validation (Zod + React Hook Form)
- Dark mode toggle
- Docker Compose setup
- Swagger / OpenAPI documentation

---

## 🛠️ Tech Stack

### Frontend
- React 18 + TypeScript
- Vite
- TailwindCSS
- React Router DOM v6
- TanStack React Query v5
- Zustand (auth & theme state)
- React Hook Form + Zod
- Axios
- Lucide React (icons)

### Backend
- Node.js + Express.js + TypeScript
- MongoDB + Mongoose
- JSON Web Tokens (JWT)
- bcryptjs (password hashing)
- Zod (request validation)
- Helmet + CORS
- Swagger / OpenAPI 3.0

---

## 📂 Project Structure

```
ServiceHive-Assingment/
├── backend/
│   ├── src/
│   │   ├── config/           # DB connection & env validator (Zod)
│   │   ├── constants/        # Roles, lead status/source enums
│   │   ├── controllers/      # Route handlers
│   │   ├── docs/             # OpenAPI spec (openapi.yaml)
│   │   ├── middleware/       # Auth, RBAC, validation, error handling
│   │   ├── models/           # Mongoose schemas (User, Lead)
│   │   ├── routes/           # Express route definitions
│   │   ├── schemas/          # Zod input schemas
│   │   ├── seed/             # Database seeding script
│   │   ├── services/         # Business logic layer
│   │   ├── types/            # TypeScript interfaces
│   │   ├── utils/            # ApiError, CSV builder, helpers
│   │   ├── app.ts            # Express app setup
│   │   └── server.ts         # Server entry point
│   ├── .env.example
│   ├── Dockerfile
│   ├── tsconfig.json
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/              # Axios instance & API functions
│   │   ├── components/
│   │   │   ├── auth/         # ProtectedRoute, RoleRoute
│   │   │   ├── layout/       # Sidebar, Topbar, AppLayout
│   │   │   ├── leads/        # LeadTable, LeadForm, Filters, Drawer
│   │   │   └── ui/           # Button, Card, Modal, Spinner, etc.
│   │   ├── constants/        # Lead status/source constants
│   │   ├── hooks/            # useDebounce, useLeads, useAuth, useToast
│   │   ├── pages/            # Dashboard, Leads, Login, Register, Users
│   │   ├── store/            # Zustand stores (auth, theme)
│   │   ├── types/            # TypeScript interfaces
│   │   ├── utils/            # cn(), formatDate, downloadFile
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── .env.example
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── package.json
├── docs/screenshots/
├── docker-compose.yml
└── .gitignore
```

---

## 🔑 Demo Credentials

Seeded automatically via `npm run seed`:

| Role | Email | Password |
| :--- | :--- | :--- |
| Admin | `admin@gigflow.com` | `Admin@123456` |
| Sales | `sales@gigflow.com` | `Sales@123456` |

---

## 💻 Local Setup

### Prerequisites
- Node.js v18+
- MongoDB running locally on port 27017
- npm

### Backend
```bash
cd backend
npm install
cp .env.example .env
npm run seed
npm run dev
```
API runs at `http://localhost:5050`

### Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Client runs at `http://localhost:5173`

---

## ⚙️ Environment Variables

### `backend/.env.example`
```env
PORT=5050
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/gigflow
JWT_SECRET=replace_with_secure_secret
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:5173
ADMIN_EMAIL=admin@gigflow.com
ADMIN_PASSWORD=Admin@123456
ADMIN_NAME=Admin User
```

### `frontend/.env.example`
```env
VITE_API_BASE_URL=http://localhost:5050/api
```

---

## 🏗️ Build Commands

```bash
cd backend && npm run build
cd frontend && npm run build
```

---

## 🐳 Docker Setup

Run the full stack (MongoDB + API + Nginx frontend) in containers:

```bash
docker compose up --build
```

Seed the database inside the container:
```bash
docker exec -it gigflow_backend npm run seed
```

| Service | URL |
| :--- | :--- |
| Frontend | `http://localhost:8080` |
| Backend API | `http://localhost:5050` |
| API Docs | `http://localhost:5050/api/docs` |

---

## 📑 API Documentation

Interactive Swagger UI available at:

```
http://localhost:5050/api/docs
```

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| POST | `/api/auth/register` | Register new Sales user |
| POST | `/api/auth/login` | Login and get JWT |
| GET | `/api/auth/me` | Get current user profile |

### Leads
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `/api/leads` | List leads (paginated, filtered) |
| POST | `/api/leads` | Create lead |
| GET | `/api/leads/:id` | Get single lead |
| PATCH | `/api/leads/:id` | Update lead |
| DELETE | `/api/leads/:id` | Delete lead |
| GET | `/api/leads/export/csv` | Export leads as CSV |

### Dashboard
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `/api/dashboard/stats` | Get dashboard statistics |

### Users
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `/api/users` | List all users (Admin only) |

---

## 🛡️ RBAC — Role-Based Access Control

### Admin
- View and manage **all leads**
- Access **Users directory** (`/users`)
- Assign lead ownership to any user

### Sales User
- View and manage **own leads only**
- Users directory is **blocked** (403 Forbidden)
- Lead ownership is **forced to self** on creation

---

## 🌐 Deployment

### Backend (Render)
1. Create a Web Service, link this repository
2. Root Directory: `backend`
3. Build Command: `npm run build`
4. Start Command: `npm start`
5. Set environment variables:
   - `PORT` — assigned by Render
   - `NODE_ENV` = `production`
   - `MONGO_URI` — MongoDB Atlas connection string
   - `JWT_SECRET` — secure random string
   - `JWT_EXPIRES_IN` = `7d`
   - `CORS_ORIGIN` — your Vercel frontend URL

### Frontend (Vercel)
1. Import repository, set Root Directory to `frontend`
2. Framework Preset: Vite
3. Environment variable: `VITE_API_BASE_URL` = your Render backend URL + `/api`

| Deployment | URL |
| :--- | :--- |
| Live Frontend | Pending deployment |
| Live Backend / API | Pending deployment |

---

## ✅ Assignment Checklist

- [x] React + TypeScript + TailwindCSS frontend
- [x] Node + Express + TypeScript backend
- [x] MongoDB + Mongoose
- [x] JWT authentication (register, login, me)
- [x] Protected routes
- [x] Password hashing (bcrypt)
- [x] Auth middleware
- [x] Request validation (Zod)
- [x] Centralized error handling
- [x] Lead CRUD operations
- [x] Lead fields: name, email, status, source, createdAt
- [x] Filter by status
- [x] Filter by source
- [x] Search by name/email
- [x] Sort latest/oldest
- [x] Multiple filters together
- [x] Backend pagination (skip + limit, 10 per page)
- [x] Pagination metadata in response
- [x] Responsive UI
- [x] Reusable components
- [x] Loading states
- [x] Empty states
- [x] Error handling UI
- [x] Form validation
- [x] RESTful API with proper status codes
- [x] Debounced search
- [x] CSV export
- [x] Role-Based Access Control (Admin + Sales)
- [x] Docker setup
- [x] Dark mode
- [x] API documentation (Swagger/OpenAPI)
- [x] .env.example files
- [x] README with setup instructions
