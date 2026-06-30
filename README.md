# SecureNominee – Centralized Nominee System

SecureNominee is a centralized nominee management platform that enables users to maintain nominee information once and securely share it across multiple organizations and services instead of repeatedly entering the same nominee details.

The project is being developed as a scalable MVP with a clean architecture, secure authentication, verification workflows, asynchronous processing, and integration-ready REST APIs.

---

# Features

## Frontend (Completed)

- Login
- Registration
- OTP Verification
- Dashboard
- Nominee Management
- Add Nominee (Modal)
- Partner Access
- Add New Partner (Modal)
- Settings
- Terms & Privacy

## Backend (In Progress)

- REST APIs using Go (Gin)
- JWT Authentication
- PostgreSQL Database
- Redis Caching
- RabbitMQ Message Queue
- Dockerized Services
- Swagger Documentation
- Logging
- Unit & Integration Testing

---

# Tech Stack

## Frontend

- Next.js (App Router)
- TypeScript
- Tailwind CSS

## Backend

- Go (Gin Framework)
- REST APIs

## Database

- PostgreSQL

## Cache

- Redis

## Message Broker

- RabbitMQ

## DevOps

- Docker
- AWS Amplify (Frontend Deployment)

---

# Repository Structure

```
SecureNominee/
│
├── docs/
│   └── architecture.md
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   ├── otp/
│   │   │   ├── terms/
│   │   │   └── (dashboard)/
│   │   │       ├── dashboard/
│   │   │       ├── nominees/
│   │   │       ├── partner-access/
│   │   │       └── settings/
│   │   │
│   │   ├── components/
│   │   │   ├── dashboard/
│   │   │   ├── layout/
│   │   │   ├── nominees/
│   │   │   └── partners/
│   │   │
│   │   ├── lib/
│   │   └── types/
│   │
│   ├── package.json
│   ├── next.config.ts
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   └── postcss.config.mjs
│
├── docker-compose.yml
├── go.mod
├── .gitignore
└── README.md
```

---

# Frontend Routes

| Page | Route | Status |
|------|-------|--------|
| Login | `/login` | ✅ |
| Registration | `/register` | ✅ |
| OTP Verification | `/otp` | ✅ |
| Dashboard | `/dashboard` | ✅ |
| Nominee Management | `/nominees` | ✅ |
| Add Nominee | Modal inside `/nominees` | ✅ |
| Partner Access | `/partner-access` | ✅ |
| Add New Partner | Modal inside `/partner-access` | ✅ |
| Settings | `/settings` | ✅ |
| Terms & Privacy | `/terms` | ✅ |

---

# Getting Started

## Clone Repository

```bash
git clone <repository-url>
cd SecureNominee
```

---

## Backend Setup

Start the required services using Docker.

```bash
docker compose up -d
```

This starts:

- PostgreSQL
- Redis
- RabbitMQ

---

## Frontend Setup

Move to the frontend directory.

```bash
cd frontend
```

Install dependencies.

```bash
npm install
```

Run the development server.

```bash
npm run dev
```

Open:

```
http://localhost:3000
```

The application redirects to the Login page.

---

# Authentication Flow

```
Login
   ↓
OTP Verification
   ↓
Dashboard
```

---

# Deployment

The frontend is intended to be deployed using **AWS Amplify**.

Deployment steps:

1. Push the repository to GitHub.
2. Open AWS Amplify Console.
3. Create a new application.
4. Connect the GitHub repository.
5. Select the `main` branch.
6. Amplify automatically detects the Next.js application.
7. Deploy.

Every future push to the `main` branch automatically triggers a new deployment.

---

# Design System

The frontend follows the design exported from Figma/Google Stitch.

### Theme

- Dark Theme

### Typography

- Hanken Grotesk
- Inter
- JetBrains Mono

### Icons

- Google Material Symbols

### Primary Color

```
#4F46E5
```

---

# Current Project Status

## Completed

- Initial project setup
- Docker configuration
- PostgreSQL, Redis & RabbitMQ setup
- Project documentation
- Complete frontend implementation
- Authentication screens
- Dashboard
- Nominee Management
- Partner Access
- Settings
- Terms & Privacy
- Mock data integration

## In Progress

- Backend API development
- PostgreSQL schema design
- Authentication implementation
- Frontend-backend integration
- AWS deployment

---

# Future Enhancements

- Light Theme
- Real API integration
- Database persistence
- JWT Authentication
- Email/SMS OTP
- Audit Logs
- Role-Based Access Control (RBAC)
- Notification System