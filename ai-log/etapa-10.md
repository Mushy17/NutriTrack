
# Stage 10 – AI Usage Log

## Tools

- **ChatGPT:** Step-by-step implementation guidance, database architecture, Docker configuration, SQL queries, React integration, testing, debugging, and documentation.
- **IntelliJ IDEA:** Development environment for the NutriTrack frontend and backend.
- **Docker Desktop:** Container management and database execution.
- **Docker Compose:** Configuration of the MariaDB service, environment variables, health checks, and persistent storage.
- **MariaDB 11.4:** Relational database for storing users, categories, and entries.
- **Node.js:** JavaScript runtime for the backend.
- **Express 5:** Framework used to implement the REST API.
- **mysql2/promise:** Database connection pooling and asynchronous SQL queries.
- **dotenv:** Loading backend environment variables.
- **React and Vite:** Frontend application and development environment.
- **PowerShell:** API testing using Invoke-RestMethod.
- **Git and GitHub:** Version control and project submission.

## Conversations

- Conversation link: https://chatgpt.com/share/6b15b430-fd5c-83eb-9e68-2e9b8c2183ba

### Conversation 1 – Configuring Docker and MariaDB

**Asked:** How to replace the in-memory storage from Stage 9 with MariaDB 11.4 using Docker Compose.

**Got:** Instructions for creating docker-compose.yml, configuring the MariaDB container, defining environment variables, adding a health check, and creating a persistent Docker volume.

**Changed or rejected:** Adapted the database and service configuration to NutriTrack instead of using the generic examples from the laboratory guide.

### Conversation 2 – Designing the Database Schema

**Asked:** How to create the relational database structure required for NutriTrack.

**Got:** SQL statements for creating the users, categories, and entries tables, including primary keys, foreign keys, data types, relationships, and sample data.

**Changed or rejected:** Used the existing NutriTrack fields and created Meal and Activity categories. Preserved three initial sample entries and introduced a demo user with ID 1.

### Conversation 3 – Starting and Testing MariaDB

**Asked:** How to start the MariaDB container and verify the database structure.

**Got:** Docker Compose commands and SQL queries for checking the container, inspecting tables, and retrieving stored entries.

**Changed or rejected:** Used the Docker Desktop environment on Windows and executed commands through the IntelliJ IDEA terminal.

### Conversation 4 – Connecting Express to MariaDB

**Asked:** How to connect the existing Express backend to the MariaDB database.

**Got:** Instructions for installing mysql2 and dotenv, configuring a connection pool in db.js, and testing database connectivity before starting the HTTP server.

**Changed or rejected:** Preserved the existing Express structure and port 3001. Added database configuration without changing the frontend API address.

### Conversation 5 – Replacing In-Memory CRUD with SQL

**Asked:** How to replace the existing in-memory operations with persistent database operations.

**Got:** SQL-based implementations of GET, GET by ID, POST, PATCH, and DELETE using parameterized queries.

**Changed or rejected:** Preserved the existing /entries resource, server-side validation, JSON response structure, and HTTP status codes. Used LEFT JOIN to retrieve category names together with entry data.

### Conversation 6 – Implementing the Categories Endpoint

**Asked:** How to retrieve the available categories from MariaDB.

**Got:** Instructions for creating routes/categories.js, implementing GET /categories, and registering the router in app.js.

**Changed or rejected:** Used NutriTrack categories instead of hardcoded TaskFlow categories. Corrected a missing default export that initially prevented the backend from starting.

### Conversation 7 – Testing Database CRUD Operations

**Asked:** How to verify that the backend correctly creates, retrieves, updates, and deletes database records.

**Got:** PowerShell commands for testing REST endpoints, creating an entry, updating its fields, checking generated IDs, and deleting records.

**Changed or rejected:** Used PowerShell-native Invoke-RestMethod commands instead of Linux-style curl examples. Tested a NutriTrack meal entry named Chicken and Rice.

### Conversation 8 – Integrating Categories into React

**Asked:** How to connect the existing React dashboard and entry form to the categories stored in MariaDB.

**Got:** Instructions for adding fetchCategories() to api.js, loading entries and categories with Promise.all(), and updating EntryForm to support database category IDs.

**Changed or rejected:** Preserved the existing dashboard layout, NutriTrack Insights analytics, form validation, and CSS Modules. Reused the existing form instead of creating a separate component.

### Conversation 9 – Implementing Edit and Delete on the Detail Page

**Asked:** How to extend EntryDetailPage.jsx with editing and deletion functionality.

**Got:** Instructions for reusing EntryForm in edit mode, loading the existing entry values, sending PATCH requests, deleting entries through DELETE, and navigating back to the dashboard.

**Changed or rejected:** Preserved the existing entry detail fields, React Router navigation, styling, and data-testid attributes. Added detail-edit and detail-delete for automated evaluation.

### Conversation 10 – Testing Persistence and Validation

**Asked:** How to verify that MariaDB stores data permanently and handles invalid requests safely.

**Got:** Instructions for restarting Express and Docker Compose, checking saved records, testing invalid entry IDs, validating calorie values, and testing SQL injection protection.

**Changed or rejected:** Used Docker Compose without the -v option to preserve the database volume. Tested SQL injection using a text value that was stored without executing SQL commands.

### Conversation 11 – Updating Documentation

**Asked:** How to document Stage 10 in the existing README and AI usage log.

**Got:** Documentation covering MariaDB architecture, Docker setup, REST endpoints, CRUD functionality, environment variables, testing, and implementation decisions.

**Changed or rejected:** Preserved the documentation and GitHub evidence from previous stages. Used the same AI log structure as Stage 9.

## What I Learned / What Did Not Work

### What I Learned

- How to run MariaDB using Docker Compose.
- How to configure persistent database storage with Docker volumes.
- How to create relational tables using SQL.
- How to define primary keys and foreign keys.
- How to establish relationships between users, categories, and entries.
- How to use SQL JOIN operations to retrieve related data.
- How to configure environment variables using .env files.
- How to connect Node.js and Express to MariaDB using mysql2/promise.
- How to use a database connection pool.
- How to verify database connectivity before starting the backend.
- How to write parameterized SQL queries.
- How to implement persistent CRUD operations.
- How to validate incoming data and handle database errors.
- How to retrieve categories dynamically from the database.
- How to reuse React components for creating and editing records.
- How to integrate PATCH and DELETE operations into a React detail page.
- How to preserve application functionality while replacing the storage layer.
- How to test SQL injection protection.
- How to verify data persistence after restarting Express and Docker.
- Why database volumes must be preserved when restarting containers.

### What Did Not Work / Challenges

- Docker commands initially failed because the Docker engine was not running.
- An existing unrelated MariaDB container had to be removed before continuing with the NutriTrack database setup.
- The categories router initially failed because the default export was missing.
- Backend validation needed to support category IDs while remaining compatible with the existing NutriTrack entry model.
- The first PATCH test returned Entry not found; the POST operation was repeated and the generated entry ID was verified.
- The React form initially used hardcoded categories and had to be adapted to retrieve category IDs from MariaDB.
- The same form needed to support both adding and editing entries without breaking existing functionality.
- IntelliJ reported an unresolved --accent CSS variable; the existing --primary variable was used instead.
- The dashboard still displayed an outdated error message referring to npm run api, which was replaced with the current Express and MariaDB instructions.
- Docker containers had to be restarted without deleting the persistent volume.

## Result

The NutriTrack application now uses MariaDB 11.4 for persistent data storage instead of the in-memory array from Stage 9.

The Express backend performs all five REST operations using parameterized SQL queries and provides a separate endpoint for retrieving categories.

The React frontend supports creating, viewing, editing, and deleting entries through the database-backed API.

Data persistence was verified after restarting both the Express backend and the MariaDB Docker container. Validation errors, nonexistent records, and SQL injection protection were also tested successfully.

The existing dashboard statistics, weekly analytics, routing, responsive design, and light/dark theme remain functional.

Stage 10 prepares NutriTrack for future authentication and multi-user functionality.
