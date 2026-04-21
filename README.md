# PrimeTrade - Backend Developer Assignment

This project is a scalable REST API with JWT Authentication, Role-Based Access Control (RBAC), and a React frontend, built for the PrimeTrade Backend Intern Assignment.

## 🚀 Key Features
- **Secure Authentication**: JWT-based login/registration with password hashing (bcrypt).
- **Role-Based Access**: Specialized views and actions for `ADMIN` vs `USER` roles.
- **Product CRUD**: Full creation, reading, updating, and deletion of product entities.
- **API Documentation**: Interactive Swagger UI at `/api-docs`.
- **Database**: PostgreSQL managed via Docker and Prisma ORM.
- **Premium Frontend**: Dark-themed, responsive UI built with React & Tailwind CSS.

## 🛠️ Technology Stack
- **Backend**: Node.js, Express, TypeScript, Prisma, PostgreSQL, Docker.
- **Frontend**: React, Vite, Tailwind CSS, Lucide icons, Axios.
- **Security**: Helmet (security headers), Zod (validation), CORS, Bcrypt.

## 📦 Getting Started

### Prerequisites
- Node.js (v18+)
- Docker & Docker Compose

### 1. Setup Backend
```bash
cd backend
npm install
# Start PostgreSQL via Docker
docker-compose up -d
# Run Prisma migrations
npx prisma migrate dev --name init
# Start development server
npm run dev
```

### 2. Setup Frontend
```bash
cd frontend
npm install
npm run dev
```

## 📚 API Documentation
Once the backend is running, visit: `http://localhost:5000/api-docs`

## 📈 Scalability & Security Notes
- **Modular Structure**: The project follows a clear separation of concerns (Controllers, Middleware, Routes, Libs).
- **Validation**: Strict input validation using Zod schemas for every endpoint.
- **Database Scalability**: Prisma makes it easy to switch databases or implement read-replicas.
- **Future Improvements**:
  - **Caching**: Implement Redis for frequently accessed product listings.
  - **Microservices**: Decouple Auth and Product services if the load increases significantly.
  - **Load Balancing**: Use Nginx or HAProxy to distribute traffic across Multiple backend instances.
  - **Dockerization**: The entire app (Backend + Frontend) can be containerized for orchestrated deployment (K8s).

---
Developed for **Primetrade.ai Hiring Team** by **Antigravity**.
