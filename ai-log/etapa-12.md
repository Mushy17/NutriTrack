# Stage 12 – AI Usage Log

## Tools

- **ChatGPT:** Step-by-step guidance for Docker containerization, configuration, troubleshooting, testing, and documentation.
- **IntelliJ IDEA:** Development environment for editing and testing the project.
- **Docker Desktop:** Container and image management.
- **Docker Compose:** Orchestration of the frontend, backend, and database services.
- **Node.js 22:** Runtime used to build the frontend and execute the backend.
- **Express:** Backend REST API framework.
- **React and Vite:** Frontend application and production build.
- **nginx:** Web server for serving the production frontend.
- **MariaDB 11.4:** Relational database with persistent storage.
- **PowerShell:** Executing Docker and project verification commands.
- **Git and GitHub:** Version control and project submission.

## Conversations

- Conversation link: https://chatgpt.com/share/6b1fdf7c-dc24-83eb-97c8-6c31b290ede2

### Conversation 1 – Understanding Stage 12 Requirements

**Asked:** How to implement Stage 12 Docker Compose containerization in the existing NutriTrack project.

**Got:** A plan for running the entire application through three Docker services: MariaDB, Express, and React with nginx.

**Changed or rejected:** Adapted the guide's TaskFlow configuration to NutriTrack while preserving its existing database schema, authentication system, and frontend routes.

### Conversation 2 – Preparing the Backend for Docker

**Asked:** How to make the Express server handle delayed MariaDB startup.

**Got:** A retry mechanism that attempts to connect to the database up to 10 times, with a delay between failed attempts.

**Changed or rejected:** Preserved the JWT_SECRET validation introduced in Stage 11 and the existing API startup behavior.

### Conversation 3 – Troubleshooting Database Connectivity

**Asked:** Why the backend displayed repeated "Database unavailable" errors and could not connect to MariaDB.

**Got:** Instructions for checking the Docker container status, starting MariaDB through Docker Compose, and displaying the complete database connection error.

**Changed or rejected:** Started the database successfully through Docker Compose instead of relying on manual container startup.

### Conversation 4 – Creating the Backend Dockerfile

**Asked:** How to package the Express backend into a Docker image.

**Got:** A Dockerfile based on node:22-alpine, using npm ci for production dependencies and running the backend as a non-root user.

**Changed or rejected:** Preserved the existing backend folder structure and added a .dockerignore file to exclude node_modules, .env, and .git.

### Conversation 5 – Creating the Frontend Dockerfile

**Asked:** How to containerize the React frontend for production.

**Got:** A multi-stage Dockerfile that builds the application using Node.js and serves the generated files through nginx.

**Changed or rejected:** Kept the existing Vite configuration and passed VITE_API_URL as a build argument.

### Conversation 6 – Configuring nginx for React Router

**Asked:** How to prevent errors when refreshing a React Router detail page.

**Got:** An nginx.conf configuration using try_files to return index.html for client-side routes.

**Changed or rejected:** Preserved the existing /entries/:id route and the custom 404 page implemented in previous stages.

### Conversation 7 – Expanding Docker Compose

**Asked:** How to modify the existing docker-compose.yml to run all three application services.

**Got:** Configuration for db, backend, and frontend, including ports, health checks, service dependencies, and environment variables.

**Changed or rejected:** Preserved the existing MariaDB named volume and the local database port mapping to support access through DataGrip.

### Conversation 8 – Configuring Environment Variables

**Asked:** How to configure database credentials, JWT authentication, and public application ports for Docker Compose.

**Got:** Instructions for updating the root .env.example and .env files, including JWT_SECRET, JWT_EXPIRES_IN, FRONTEND_PORT, and BACKEND_PORT.

**Changed or rejected:** Preserved the existing local database credentials and kept backend/.env separate from the root Docker Compose configuration.

### Conversation 9 – Validating Docker Compose Configuration

**Asked:** How to check the configuration before starting the application.

**Got:** Instructions for running docker compose config --services and docker compose config --quiet.

**Changed or rejected:** Verified that all three services were configured correctly before building Docker images.

### Conversation 10 – Starting the Complete Application

**Asked:** How to build and start the frontend, backend, and database together.

**Got:** Instructions for running docker compose up --build -d and inspecting service status through docker compose ps.

**Changed or rejected:** Stopped the separately running backend to avoid a port conflict and used Docker Compose to manage the complete application.

### Conversation 11 – Understanding Docker and Local Development

**Asked:** Whether the frontend and backend must also be started manually using npm run dev.

**Got:** An explanation that Docker Compose starts both services automatically, so separate Node.js processes are unnecessary.

**Changed or rejected:** Used the production frontend served by nginx on port 8080 instead of the Vite development server on port 5173.

### Conversation 12 – Testing Authentication in Docker

**Asked:** How to verify that the containerized NutriTrack application works correctly.

**Got:** Instructions for accessing the application at http://localhost:8080 and testing JWT authentication with the existing demo account.

**Changed or rejected:** Preserved the Stage 11 authentication system without introducing separate Docker-specific login logic.

### Conversation 13 – Testing Database Persistence

**Asked:** How to verify that application data survives Docker Compose restarts.

**Got:** Instructions for creating a test entry, executing docker compose down followed by docker compose up -d, and checking the saved entry.

**Changed or rejected:** Avoided docker compose down -v because it removes the MariaDB data volume.

### Conversation 14 – Testing React Router Refresh

**Asked:** How to verify that refreshing an entry detail page does not produce an nginx 404 error.

**Got:** Instructions for