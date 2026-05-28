## BuildBridge
BuildBridge is a full‑stack web application that connects project owners directly with contractors, streamlines project milestones, digital agreements, and secure payments – all in one platform. Built with Spring Boot (Java) on the backend, React on the frontend, PostgreSQL for data, and WebSockets for real‑time updates.

Detailed Software Requirement Specification: [[BuildBridge Software Requirement Specification](files/BuildBridge.odt)]

## Table of Contents
1. Key Features
2. System Architecture
3. Backend Flow (Mermaid)
4. Frontend Flow (Mermaid)
5. Tech Stack
6. Project Structure
7. Installation & Setup
8. Deployment
9. Testing
10. Contributing
11. License

## Key Features
```
Multi‑role Authentication – Contractors and Project Owners – JWT + refresh tokens
Project Owner Experience – Create, edit, publish projects; receive proposals; approve milestones; download PDF agreements
Contractor Dashboard – Browse open projects, submit proposals, upload work evidence (photos/videos), request milestone approvals
Digital Agreements – Automatic PDF generation (OpenPDF) with e‑signatures (signature pad)
Step‑by‑Step Workflow – Contractors define project steps; owners approve each step with media validation
File Storage – All files (PDFs, images, videos) stored directly in PostgreSQL (BYTEA) – no external cloud needed
Real‑time Notifications – WebSocket (STOMP) + fallback polling – toasts for new proposals, step approvals, etc.
Dark Mode & Theming – Tailwind CSS with dark/light toggle, persisted in database
Admin‑like Settings – Subscription plans, email notifications, account deletion
```

## System Architecture
BuildBridge follows a headless, layered architecture with a clear separation between the React SPA, the Spring Boot REST API, and PostgreSQL. This design ensures maintainability, scalability, and easy debugging.

Below is the overview architecture diagram:

# Overview Architecture
![Overview Architecture](files/BuildBridgeOverview.png)

# Backend Architecture
![Backend Architecture](files/buildbridgeBackend.png)

# Frontend Architecture
![Frontend Architecture](files/BuildBridgeFrontend1.png)

## Tech Stack
# Frontend
```
React 18 + JavaScript - Component‑driven UI
Vite - Build tool & dev server
Tailwind CSS + glassmorphism - Styling & dark mode
Framer Motion - Animations & transitions
React Router v6	 -  Client‑side routing
Axios - HTTP client with interceptors
React Hook Form + Zod - Form handling & validation
Zustand / Context API - State management (lightweight)
react‑dropzone - File upload (drag & drop)
react‑signature‑canvas - Digital signatures
react‑hot‑toast	 -  Notifications
@hello‑pangea/dnd - Drag‑and‑drop step reordering
```

# Backend
```
Spring Boot 3.5.6 (Java 21)	- Core framework
Spring Security + JWT - Authentication & authorisation
Spring Data JPA (Hibernate)	- ORM & database access
PostgreSQL 15+	- Primary relational database
OpenPDF	- PDF generation (agreements)
Spring WebSocket + STOMP - Real‑time notifications
Spring Mail	- Email sending (SMTP)
Maven - Build & dependency management
```

# Infrastructure & DevOps
```
Linux (Kali / Ubuntu) - Development environment
Docker + Docker Compose	 -  Containerisation (optional)
GitHub Actions -	CI/CD pipeline
AWS EC2 / Render - Hosting (backend)
Vercel / Netlify - Frontend hosting
PostgreSQL (managed) - Cloud database (AWS RDS / Neon)
Sentry - Error tracking
Prometheus + Grafana - Metrics & monitoring (optional)
```

## Project Structure
```
buildbridge/
├── backend/
│   ├── src/main/java/com/buildbridge/
│   │   ├── config/           # Security, CORS, WebSocket, JWT filter
│   │   ├── controller/       # REST endpoints
│   │   ├── service/          # Business logic
│   │   ├── repository/       # Spring Data JPA
│   │   ├── entity/           # JPA entities (User, Project, Step, Media...)
│   │   ├── dto/              # Request/Response DTOs
│   │   ├── security/         # JwtTokenProvider, UserDetailsService
│   │   ├── exception/        # Custom exceptions + GlobalHandler
│   │   ├── util/             # PdfUtil, MediaTypeValidator, SignatureUtil
│   │   └── enums/            # Role, ProjectStatus, StepStatus, etc.
│   ├── src/main/resources/
│   │   ├── application.properties
│   │   └── templates/        # Agreement HTML template
│   └── pom.xml
├── frontend/
│   ├── src/
│   │   ├── components/       # Reusable UI (Sidebar, Button, ProjectCard...)
│   │   ├── pages/            # ContractorDashboard, OwnerDashboard, HomePage...
│   │   ├── hooks/            # useAuth, useProjects, useSteps
│   │   ├── services/         # Axios API calls (auth, project, step...)
│   │   ├── context/          # AuthContext, ThemeContext, NotificationContext
│   │   ├── utils/            # formatters, validators, constants
│   │   ├── styles/           # global.css (Tailwind)
│   │   └── App.jsx
│   ├── public/
│   ├── .env
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
├── docker-compose.yml        # (optional) PostgreSQL + Redis
├── .github/workflows/ci.yml  # GitHub Actions
└── README.md
```

## Installation & Setup
```
Prerequisites
Java 17+ (JDK 21 recommended)
Maven (or use the wrapper ./mvnw)
Node.js 18+ and npm / yarn
PostgreSQL 15+ (running locally or via Docker)
Git
```

## Clone Repository
```
git clone https://github.com/dan9el8/buildbridge.git
cd buildbridge
```
## Running Backend
```
./mvnw clean install
./mvnw spring-boot:run
```

## Frontend Setup
```
cd ../frontend
cp .env.example .env
# Edit .env and set VITE_API_URL=http://localhost:8080/api
npm install
npm run dev
```

## Using Docker
```
docker-compose up -d
```

## Deployment
# Backend (Spring Boot)
```
Package as JAR: ./mvnw clean package
Run on a VPS (e.g., AWS EC2, DigitalOcean) or platform like Render.
Use environment variables for spring.datasource.url, jwt.secret, etc.
Consider spring.profiles.active=prod with production‑grade settings.
```

# Frontend (React + Vite)
```
Build static files: npm run build
Deploy the dist/ folder to Vercel, Netlify, or an Nginx server.
Set VITE_API_URL to the production backend URL.
```

# Database
```
Use AWS RDS (PostgreSQL) or Neon (serverless).
Run migrations with spring.jpa.hibernate.ddl-auto=update (or better, use Flyway/Liquibase).
Environment Variables (backend)
#Properties
#PostgreSQL
spring.datasource.url=jdbc:postgresql://your-db-host:5432/buildbridge
spring.datasource.username=your_user
spring.datasource.password=your_password
#JWT
jwt.secret=your-very-long-secret-key-32-characters-minimum
jwt.expirationMs=86400000
#Email (optional)
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=you@gmail.com
spring.mail.password=your-app-password
```

## Testing
# Backend unit
```
cd backend && ./mvnw test -	JUnit 5 + Mockito
Backend integration	./mvnw verify - Spring Boot Test + H2
```

# Frontend unit
```
cd frontend && npm run test	Vitest + React - Testing Library
E2E (frontend)	npm run test:e2e (Playwright)	- Playwright
Load testing	- Custom k6 script in /loadtests	k6
```

# Full backend test
```
cd backend
./mvnw clean test
```
# Full frontend test
```
cd frontend
npm run test
```

## Contributing
We welcome contributions! Please read our Contributing Guidelines before submitting a pull request.
```
Fork the repository.
Create a feature branch (git checkout -b feature/amazing-feature).
Commit your changes (git commit -m 'Add some amazing feature').
Push to the branch (git push origin feature/amazing-feature).
Open a Pull Request.
```

## License
Distributed under the Apache License 2.0. See LICENSE for more information.