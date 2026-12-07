# Stage 11 – AI Usage Log

## Tools

- **ChatGPT:** Step-by-step implementation guidance, JWT authentication, bcrypt password hashing, authorization middleware, React integration, troubleshooting, testing, and documentation.
- **IntelliJ IDEA:** Development environment for the Express backend and React frontend.
- **Node.js:** JavaScript runtime for the backend.
- **Express 5:** Framework used to implement the authentication REST API.
- **MariaDB 11.4:** Relational database for storing users, password hashes, and user-owned entries.
- **Docker Desktop and Docker Compose:** Database container management and persistence.
- **bcryptjs:** Secure password hashing and password verification.
- **jsonwebtoken:** JWT generation, signature verification, and token expiration.
- **mysql2/promise:** Parameterized database queries and connection pooling.
- **React:** Frontend authentication forms and session management.
- **React Router:** Protected routes, navigation, and redirects.
- **PowerShell:** API testing using Invoke-RestMethod.
- **Git and GitHub:** Version control and project submission.

## Conversations

- Conversation link: https://chatgpt.com/share/6b16b10f-5c50-83eb-95b4-358d8b73e1e5

### Conversation 1 – Understanding Stage 11 Requirements

**Asked:** How to implement Stage 11 authentication with JWT in the existing NutriTrack application.

**Got:** An implementation plan covering user registration, login, logout, bcrypt password hashing, JWT generation, protected routes, and user data isolation.

**Changed or rejected:** Adapted the laboratory guide from TaskFlow to NutriTrack, preserving the existing /entries resource, React components, and database structure.

### Conversation 2 – Installing Authentication Dependencies

**Asked:** How to prepare the Express backend for JWT authentication.

**Got:** Instructions for installing bcryptjs and jsonwebtoken, generating a random JWT secret, configuring environment variables, and validating the secret during server startup.

**Changed or rejected:** Preserved the existing Express configuration and used a private JWT_SECRET stored in backend/.env instead of a hardcoded secret.

### Conversation 3 – Preparing Demo Users

**Asked:** How to create two demo accounts with bcrypt password hashes and separate NutriTrack entries.

**Got:** Instructions for generating bcrypt hashes and updating the users and entries tables in MariaDB.

**Changed or rejected:** Preserved the existing three records for user ID 1 and added two records for user ID 2 without deleting the database volume.

### Conversation 4 – Troubleshooting MariaDB Transactions

**Asked:** Why SQL UPDATE commands were not completing and why MariaDB returned a lock wait timeout.

**Got:** Instructions for inspecting MariaDB connections, checking active InnoDB transactions, and identifying the blocking connection.

**Changed or rejected:** Used the MariaDB root account to inspect transactions because the application database user did not have the PROCESS privilege. Released the blocked connection without resetting the database.

### Conversation 5 – Correcting bcrypt Password Hashes

**Asked:** Why authentication returned Invalid email or password even though the authentication routes were implemented.

**Got:** SQL queries for inspecting user records, checking bcrypt hash lengths, and updating the stored password hashes.

**Changed or rejected:** Corrected the existing demo users directly in MariaDB and verified that both accounts had valid bcrypt-format hashes.

### Conversation 6 – Implementing Authentication Routes

**Asked:** How to implement user registration, login, and current-user verification.

**Got:** An Express router containing POST /auth/register, POST /auth/login, and GET /auth/me, with bcrypt password hashing, JWT creation, and error handling.

**Changed or rejected:** Preserved the mandatory request fields nume, email, and parola from the guide while using the existing English database columns name, email, and password_hash.

### Conversation 7 – Protecting Backend Routes

**Asked:** How to prevent unauthenticated users from accessing NutriTrack entries.

**Got:** A requireAuth middleware that verifies Authorization: Bearer tokens and extracts the authenticated user ID.

**Changed or rejected:** Applied the middleware to /entries while keeping /categories public, consistent with the guide's architecture.

### Conversation 8 – Implementing User Data Ownership

**Asked:** How to replace DEMO_USER_ID with the authenticated user's ID.

**Got:** Instructions for updating all GET, POST, PATCH, and DELETE database operations to use req.user.id.

**Changed or rejected:** Preserved the existing SQL query structure, validation functions, category handling, and API response format. Corrected the POST and PATCH calls to pass userId into getEntry().

### Conversation 9 – Testing JWT Authentication and Authorization

**Asked:** How to verify login, protected routes, and data separation between two users.

**Got:** PowerShell commands for authenticating Ana and Bogdan, sending JWT tokens in HTTP headers, and testing unauthorized access.

**Changed or rejected:** Used NutriTrack demo users and entries instead of the TaskFlow examples. Confirmed HTTP 401 without authentication and HTTP 404 when accessing another user's entries.

### Conversation 10 – Updating the React API Client

**Asked:** How to send JWT tokens automatically from the React frontend.

**Got:** An updated api.js with token storage, Authorization headers, login, register, fetchMe, and unauthorized-response handling.

**Changed or rejected:** Preserved all existing CRUD functions and the /categories endpoint from Stage 10.

### Conversation 11 – Implementing Authentication Context

**Asked:** How to manage the authenticated user and maintain sessions after refreshing the application.

**Got:** An AuthProvider, a useAuth hook, session verification through /auth/me, and a ProtectedRoute component.

**Changed or rejected:** Separated the context, provider, and hook into different files to satisfy the React Fast Refresh ESLint rules without disabling lint checks.

### Conversation 12 – Configuring Public and Private Routes

**Asked:** How to integrate authentication into the existing React Router structure.

**Got:** Instructions for wrapping the application in AuthProvider and protecting the Dashboard and entry detail routes.

**Changed or rejected:** Preserved the existing About, How to Use, and custom 404 pages. Kept informational pages public.

### Conversation 13 – Implementing Login and Register Pages

**Asked:** How to create authentication forms consistent with the NutriTrack interface.

**Got:** Controlled React forms with field validation, authentication error messages, navigation, and CSS Modules.

**Changed or rejected:** Kept the interface in English and preserved the required data-testid attributes for automated evaluation.

### Conversation 14 – Implementing Logout and Header Navigation

**Asked:** How to display the authenticated user's name and add Logout to the existing application header.

**Got:** An updated Layout component with conditional navigation links, user information, and a logout button.

**Changed or rejected:** Preserved the NutriTrack logo, existing header layout, navigation to About and How to Use, footer, and styling.

### Conversation 15 – Testing Authentication in the Browser

**Asked:** How to verify the complete authentication flow using React.

**Got:** Testing instructions for login, logout, registration, session persistence, invalid credentials, duplicate emails, and user data isolation.

**Changed or rejected:** Tested the implementation using Ana Demo, Bogdan Demo, and a newly registered test user while retaining the existing NutriTrack functionality.

### Conversation 16 – Documentation

**Asked:** How to document Stage 11 in the README and AI usage log.

**Got:** Documentation covering authentication architecture, bcrypt, JWT, protected routes, user ownership, demo accounts, environment variables, testing, and security considerations.

**Changed or rejected:** Preserved the documentation and GitHub checklist links from Stages 1–10 and maintained the same AI log structure used in previous stages.

## What I Learned / What Did Not Work

### What I Learned

- How to implement authentication with JWT in Express.
- How to generate and verify JWT tokens using jsonwebtoken.
- How to securely hash passwords using bcryptjs.
- Why passwords must never be stored as plain text.
- How bcrypt verifies passwords without decrypting them.
- How to configure JWT_SECRET and token expiration.
- How to validate environment variables before starting the backend.
- How to implement registration, login, and current-user endpoints.
- How to handle invalid credentials with HTTP 401.
- How to handle duplicate email addresses with HTTP 409.
- How to create Express authentication middleware.
- How to read and verify Authorization: Bearer headers.
- How to obtain the user ID from a verified JWT.
- How to restrict SQL queries to the authenticated user.
- Why a user must receive HTTP 404 when accessing another user's entry.
- How to protect React routes using React Router.
- How to manage authentication state using React Context.
- How to maintain an authenticated session after a browser refresh.
- How to implement login, registration, and logout forms.
- How to automatically attach JWT tokens to API requests.
- How to keep user data separated in a multi-user application.
- How to investigate MariaDB transaction locks.
- How to preserve existing functionality while introducing authentication.

### What Did Not Work / Challenges

- The existing database initially contained only the Demo User from Stage 10.
- Changes made to database/schema.sql did not automatically modify the existing MariaDB volume.
- The initial demo password was not stored as a valid bcrypt hash.
- SQL UPDATE operations were blocked by an unfinished MariaDB transaction.
- The application database user did not have permission to inspect information_schema.INNODB_TRX.
- A blocking MariaDB connection had to be identified and closed before updating users.
- The first authentication attempt failed because the demo accounts had not been updated correctly in the active database.
- The stored bcrypt hashes initially had an incorrect length and had to be replaced.
- The existing entries.js implementation still contained calls to getEntry() without the authenticated user ID.
- The fixed DEMO_USER_ID from Stage 10 had to be removed from all entry operations.
- React authentication integration had to preserve the existing dashboard, routes, CSS Modules, and analytics.
- ESLint reported an unused createContext import in AuthContext.jsx, which was removed.
- The React authentication context was split into separate files to avoid Fast Refresh lint errors.
- Existing frontend API requests had to be updated to include JWT tokens.

## Result

The NutriTrack application now supports authentication and authorization using JWT.

Users can register new accounts, log in, log out, and maintain their authenticated sessions after refreshing the browser.

Passwords are stored as bcrypt hashes in MariaDB, and authentication tokens are generated and verified by the Express backend.

All /entries operations are protected and restricted to the authenticated user through req.user.id.

User data isolation was tested successfully using Ana Demo and Bogdan Demo. Unauthorized requests return HTTP 401, while attempts to access another user's entries return HTTP 404.

The React frontend includes Login and Register pages, an authentication context, protected routes, and conditional header navigation.

Newly registered users receive their own empty Dashboard and can create entries that are not visible to other users.

The existing CRUD operations, dashboard statistics, NutriTrack Insights analytics, responsive interface, and light/dark theme remain functional.

Frontend lint and production build checks, as well as backend syntax checks, completed successfully.

Stage 11 prepares NutriTrack for the next stage, where the complete application will be configured to run through Docker Compose.
