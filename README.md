# Workbench Role & Permission Builder

## Project Overview
This project implements the Workbench Role & Permission Builder, a flexible permission system that allows teams to create custom roles tailored to their workflows. It provides a full-stack solution for defining roles, assigning them to users, and calculating effective permissions using a union-based resolution strategy.

## Features
- **Role Creation**: Build custom roles with fine-grained permissions.
- **Role Editing**: Update roles and modify permissions as workflows evolve.
- **Role Assignment**: Assign one or more roles to users.
- **Role Removal**: Revoke roles from users.
- **Effective Permissions**: View the finalized, aggregated permissions a user holds based on all their assigned roles.

## Tech Stack
### Frontend
- React 18
- TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- Zod (Validation)
- React Hot Toast (Notifications)

### Backend
- Node.js
- Express.js
- TypeScript
- Zod (Validation)
- In-memory Map Storage

## Installation

1. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```

2. Install frontend dependencies:
   ```bash
   cd frontend
   npm install
   ```

## Running Locally

**Both backend and frontend must be running.** Open two terminals:

1. Start the backend (terminal 1):
   ```bash
   cd backend
   npm run dev
   ```
   Backend API: `http://localhost:4000/api/v1`

2. Start the frontend (terminal 2):
   ```bash
   cd frontend
   npm run dev
   ```
   Open in browser: `http://localhost:5173`

**Or use the start script** (runs both):
```bash
chmod +x start.sh
./start.sh
```

**If `npm run dev` shows 403 errors** (can happen on unusual file paths), use production preview instead:
```bash
# Terminal 1: backend
cd backend && npm run dev

# Terminal 2: frontend (build + serve)
cd frontend && npm start
```

The frontend proxies API requests to the backend, so no extra env config is needed. Optional: copy `frontend/.env.example` to `frontend/.env`.

## Sample Data
The application is pre-seeded with the following data on startup:

### Roles
- **Owner**: Full system access
- **Project Manager**: Can manage projects and tasks
- **Viewer**: Read-only access
- **Contractor**: External contractor access

### Users
- **Sarah**: Owner
- **Alex**: Project Manager
- **John**: Viewer
- **Emma**: Viewer + Contractor

## Architecture Overview
The system follows a clean, layered architecture in the backend (Controller -> Service -> Repository) and a component-driven architecture in the frontend. Permission resolution uses a Union-based strategy where all permissions across a user's assigned roles are collected, duplicates removed, and the resulting set is the final access level. 

See `Architecture.md` for a detailed breakdown of the domain model and resolution strategy.
