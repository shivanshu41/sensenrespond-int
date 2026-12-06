# Node.js Microservices Reference Architecture Template

A standard Node.js reference template demonstrating a microservices architecture. This template includes a root API Gateway / Orchestrator service and standalone microservices housed in a dedicated `services/` directory, configured for local development and containerized deployment with Docker Compose and npm workspaces.

---

## Architecture Overview

```
                        +------------------------+
                        |   Client / Request     |
                        +-----------+------------+
                                    |
                                    v
                        +------------------------+
                        |  API Gateway (Port 3000)
                        +---+----------------+---+
                            |                |
             +--------------+                +--------------+
             | /api/auth/*                                  | /api/users/*
             v                                              v
+-------------------------+                    +-------------------------+
|   Auth Microservice     |                    |   User Microservice     |
|      (Port 4001)        |                    |      (Port 4002)        |
+-------------------------+                    +-------------------------+
```

### Components

1. **API Gateway / Orchestrator (`api-gateway` / `index.js`)**
   - Serves as the single entry point for client requests (running on port `3000`).
   - Routes requests to target microservices (`/api/auth/*` -> Auth Service, `/api/users/*` -> User Service).
   - Provides unified health checks and proxy routing.

2. **Auth Service (`services/auth-service`)**
   - Independent microservice running on port `4001`.
   - Manages user authentication, token generation, login, and registration logic.

3. **User Service (`services/user-service`)**
   - Independent microservice running on port `4002`.
   - Manages user profiles, user listing, and user account management.

---

## Directory Structure

```
templates/nodejs-microservices/
├── README.md                 # Documentation and reference guide
├── docker-compose.yml        # Docker Compose configuration for all services
├── package.json              # Root package configuration & npm workspaces definition
├── Dockerfile                # Dockerfile for root API Gateway
├── index.js                  # Root API Gateway entry point
├── api-gateway/              # Standalone API Gateway module
│   ├── package.json
│   ├── index.js
│   └── Dockerfile
└── services/                 # Standalone Microservices folder
    ├── auth-service/         # Authentication & Authorization microservice
    │   ├── package.json
    │   ├── index.js
    │   └── Dockerfile
    └── user-service/         # User Management microservice
        ├── package.json
        ├── index.js
        └── Dockerfile
```

---

## Prerequisites

- **Node.js**: v16+ (v18 or v20 recommended)
- **npm**: v7+ (with npm workspaces support)
- **Docker & Docker Compose**: (Optional, for containerized execution)

---

## Getting Started

### 1. Local Development (npm Workspaces)

Install dependencies for all workspaces from the root directory:

```bash
npm install
```

Start services:

- **API Gateway**: `npm run start:gateway` (or `node index.js` from root)
- **Auth Service**: `npm run start:auth`
- **User Service**: `npm run start:user`

Or run all services concurrently:

```bash
npm run start:all
```

### 2. Running with Docker Compose

To build and start all microservices using Docker Compose:

```bash
docker-compose up --build
```

To shut down the services:

```bash
docker-compose down
```

---

## API Endpoints

### API Gateway (Port 3000)

| Method | Endpoint | Description | Proxied Service Target |
|--------|----------|-------------|-------------------------|
| GET | `/health` | Gateway health status | Gateway Internal |
| POST | `/api/auth/login` | User login | Auth Service (`POST /login`) |
| POST | `/api/auth/register` | User registration | Auth Service (`POST /register`) |
| GET | `/api/auth/verify` | Validate auth token | Auth Service (`GET /verify`) |
| GET | `/api/users/profile` | Get user profile | User Service (`GET /profile`) |
| GET | `/api/users/list` | Get user list | User Service (`GET /list`) |

---

## Microservice Direct Ports (for internal testing)

- **Auth Service**: `http://localhost:4001`
- **User Service**: `http://localhost:4002`
