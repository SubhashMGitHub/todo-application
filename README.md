# Todo App

Full-stack todo application: **Spring Boot + MySQL** (backend) and **React** (frontend).

## Structure

```
spring-boot-api/
├── backend/     # Spring Boot API (port 8080)
├── frontend/   # React + Vite (port 5173)
└── README.md
```

## Requirements

- **Java 17+**, Maven 3.6+
- **MySQL 8** (running, database `todo_db` created)
- **Node.js 18+** (for frontend)

## Setup

1. **MySQL**: Create database and set password in `backend/src/main/resources/application.yml`:
   ```sql
   CREATE DATABASE todo_db;
   ```
   Update `spring.datasource.password` if your MySQL password is different.

2. **Backend** (must run from `backend` folder — root has no `pom.xml`)
   ```bash
   cd backend
   mvn spring-boot:run
   ```
   Or from project root: double-click **`run-backend.bat`** (Windows).  
   API: http://localhost:8080

3. **Frontend**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   App: http://localhost:5173

## API

| Method | Path | Description |
|--------|------|-------------|
| GET | /api/todos | List all todos |
| POST | /api/todos | Create todo (`{"title":"..."}`) |
| GET | /api/todos/{id} | Get one todo |
| PUT | /api/todos/{id} | Update todo |
| PATCH | /api/todos/{id}/toggle | Toggle completed |
| DELETE | /api/todos/{id} | Delete todo |
