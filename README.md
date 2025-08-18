# backendProject


📌 Project & Task Management System

A full-stack application for managing projects and their tasks.
Users can create projects, add tasks with statuses, update progress, and manage them efficiently.

🚀 Features

🔐 Authentication (JWT-based, authentication if extended)

📂 Projects

Create, update, delete projects

Assign tasks to projects

✅ Tasks

Add, update, delete tasks

Status: todo | in-progress | done

Search tasks by status

📊 Frontend

React with Tailwind for UI

Task CRUD with modal dialogs

Real-time updates (no refresh needed)

🛠️ Tech Stack

Backend: Node.js, Express.js, MongoDB, Mongoose

Frontend: React.js, TailwindCSS

Auth: JWT Authentication

Database: MongoDB


⚙️ Installation
1️⃣ Clone the repo
https://github.com/Byashpaswan/backendProject.git


2️⃣ Backend Setup

cd backendProject
npm install


Create a .env file in backend/ with:

PORT=5000
MONGO_URI=mongodb://localhost:27017/projectTaskDB
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=2h


Start backend:

npm start



RUN SEED:

node src/seed/seed.js




📡 API Endpoints
🔑 Authentication

POST /api/auth/register → Register

POST /api/auth/login → Login

📂 Projects

POST /api/project/create → Create

GET /api/project/ → List all user projects

GET /api/project/:id → Get project by ID

PUT /api/project/:id → Update project

DELETE /api/project/:id → Delete project

✅ Tasks

POST /api/task/:projectId → Create task

GET /api/task/:projectId → Get tasks of a project

PUT /api/task/:id → Update task

DELETE /api/task/:id → Delete task

GET /api/task/search?status=pending → Search tasks by status

