# Kart Tracker

A full-stack CRUD web application for managing karting drivers, tracks, and training sessions with lap times, built with **NestJS**, **TypeORM**, **PostgreSQL**, and **React**, and containerized with **Docker Compose**.

---

## Author

- **Paweł Kiełbasa**

---

## Tech Stack

### Backend
- **Node.js**, **NestJS**, **TypeScript**
- **TypeORM** + **PostgreSQL** (with migrations)
- **class-validator** / **class-transformer** (DTO validation)
- **Swagger / OpenAPI** (`/api/docs`)
- Global `ExceptionFilter` for consistent HTTP error responses

### Frontend
- **React**, **TypeScript**, **Vite**
- **Tailwind CSS**
- **Zustand** (global state management)
- **Axios** (API client layer)
- **React Router**

### DevOps & Tooling
- **Docker** & **Docker Compose** (`db`, `backend`, `frontend`)
- Environment variables via `.env`
- **ESLint** & **Prettier**

---

## Project Scope

### In Scope
- Full REST API CRUD for three related entities: `Drivers`, `Tracks`, and `Sessions`
- `1:N` relationships (`Drivers → Sessions`, `Tracks → Sessions`) and relational endpoints
- Pagination (`limit`, `offset`, returning `total`, `count`, `offset`, `limit`) and sorting (`sortBy`, `order`)
- Backend DTO validation (HTTP `4xx` responses) and matching frontend validation
- Global exception handling on the backend and error feedback in the UI
- OpenAPI / Swagger documentation available at `/api/docs`
- TypeORM database migrations for PostgreSQL
- Reusable `FormModal` and `FormField` components for creating (`POST`) and editing (`PATCH`) records
- Basic accessibility (form labels, focus states, validation/error messages)
- Containerized setup via `docker compose up`

### Out of Scope
- Automated tests (unit, component, and E2E)
- Authentication, registration, and user roles (JWT)
- CI/CD pipelines

---

### Entities
- **`drivers`**: `id` (PK, integer), `nickname` (varchar), `email` (varchar), `phoneEncrypted` (varchar, nullable), `createdAt` (timestamp)
- **`tracks`**: `id` (PK, integer), `name` (varchar), `city` (varchar), `lengthMeters` (integer, nullable), `createdAt` (timestamp)
- **`sessions`**: `id` (PK, integer), `title` (varchar), `notes` (text, nullable), `bestLapMs` (integer), `sessionDate` (timestamp), `driverId` (FK, integer), `trackId` (FK, integer)

### Relationships
- **Drivers (1) — (N) Sessions**
- **Tracks (1) — (N) Sessions**

---

## API Endpoints

Interactive Swagger documentation is available at: `http://localhost:3000/api/docs` *(adjust the port if configured differently in your `.env`)*.

### Drivers
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/drivers` | List drivers (supports `limit`, `offset`, `sortBy`, `order`) |
| `GET` | `/drivers/:id` | Get a single driver |
| `GET` | `/drivers/:id/sessions` | Get sessions for a driver |
| `POST` | `/drivers` | Create a driver |
| `PATCH` | `/drivers/:id` | Update a driver |
| `DELETE` | `/drivers/:id` | Delete a driver |

### Tracks
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/tracks` | List tracks (supports `limit`, `offset`, `sortBy`, `order`) |
| `GET` | `/tracks/:id` | Get a single track |
| `GET` | `/tracks/:id/sessions` | Get sessions for a track |
| `POST` | `/tracks` | Create a track |
| `PATCH` | `/tracks/:id` | Update a track |
| `DELETE` | `/tracks/:id` | Delete a track |

### Sessions
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/sessions` | List sessions (supports `limit`, `offset`, `sortBy`, `order`) |
| `GET` | `/sessions/:id` | Get a single session |
| `POST` | `/sessions` | Create a session |
| `PATCH` | `/sessions/:id` | Update a session |
| `DELETE` | `/sessions/:id` | Delete a session |

---

### 1. Clone the repository
```bash
git clone [https://github.com/pawelkgith/kart-tracker.git](https://github.com/pawelkgith/kart-tracker.git)
cd kart-tracker
```

### 2. Configure environment variables
Create a `.env` file based on `.env.example` (do not commit real secrets to the repository):
```bash
cp .env.example .env
```

### 3. Run the application
```bash
docker compose up --build
```

This starts three services:
- **`db`** — PostgreSQL database
- **`backend`** — NestJS REST API (`http://localhost:3000`, Swagger: `http://localhost:3000/api/docs`)
- **`frontend`** — React UI (`http://localhost:5173`)

### 4. Stop the services
```bash
docker compose down
```

---

## Database Migrations

To generate and run TypeORM migrations from the backend directory:

```bash
# Generate a new migration
npm run migration:generate -- src/migrations/MigrationName

# Apply pending migrations
npm run migration:run

# Revert the last migration
npm run migration:revert
```

---

## Git Workflow

- Development is done on feature branches (`feat/*`).
- Changes are merged via Pull Requests with small, descriptive commits.
