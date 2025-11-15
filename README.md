📘 SkillMatch Hub — Full-Stack Skill Mapping & Mentorship Platform

A production-style full-stack application designed to showcase real-world engineering skills.
Built with React + TypeScript + Tailwind + Framer Motion and NestJS + PostgreSQL + TypeORM + JWT Auth, SkillMatch Hub helps users map skills, find mentors, and visualize growth using analytics.

🎯 Built to impress senior developers, hiring managers, and recruiters.

🚀 Live Architecture Overview
Frontend (React + TypeScript + Tailwind + Framer Motion)

Modern UI with 3D/animated components

Reusable React components

Protected routes

Beautiful landing page & authentication UI

Skill visualizations (graph-ready)

Backend (NestJS + TypeORM + PostgreSQL)

Modular architecture

Layered service/controller/dto pattern

JWT-based authentication

TypeORM-based database access

Clean code with strict TypeScript

Ready for Docker and CI/CD

Database

PostgreSQL relational model

Users, profiles, skills, mentor records

🧩 Core Features
🔐 JWT Authentication

Register

Login

Secured routes

Password hashing (bcrypt)

Persistent sessions

🧭 Skill Mapping

Users can add/update their skills

Skill levels tracked visually

Skill growth stored in DB

🧠 Mentor Recommendation Engine (expandable)

Connects users with mentors based on skills

Graph-style dataset (ready for Neo4j)

Built for real-world matching logic

📊 Team Analytics Dashboard

Visual charts showing

Skill gaps

Team member strengths

Growth over time

Uses real data stored in the backend

🎨 Modern UI & UX

3D interactive hero section

Animated buttons

Smooth page transitions

Clean typography

Glassmorphism elements

🏗 Tech Stack
Frontend

React

TypeScript

TailwindCSS

Framer Motion

React Router

Axios

Backend

NestJS

TypeScript

PostgreSQL

TypeORM

Passport + JWT

Infra / Dev Tools

Node.js

Yarn / npm

ESLint + Prettier

Git + GitHub

📂 Project Structure
skillmatch-hub/
│
├── backend/
│   ├── src/
│   │   ├── app.module.ts
│   │   ├── main.ts
│   │   ├── auth/
│   │   └── users/
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── App.tsx
│   │   ├── main.tsx
│   └── package.json
│
└── README.md

🛠 Setup Instructions
Clone the project
git clone https://github.com/landagenishant25-afk/SkillMatch-Hub.git
cd SkillMatch-Hub

🔧 Backend Setup (NestJS)
cd backend
npm install

Configure environment

Create a file:

backend/.env


Add:

DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASS=yourpassword
DATABASE_NAME=skillmatch
JWT_SECRET=supersecretkey

Run backend
npm run start:dev


Backend runs on:

👉 http://localhost:3000

Health check:

👉 http://localhost:3000/api/health

🎨 Frontend Setup (React)
cd ../frontend
npm install
npm run dev


Frontend runs on:

👉 http://localhost:5173

🧪 API Endpoints
Auth
Method	Endpoint	Description
POST	/auth/register	Register new user
POST	/auth/login	Login + return JWT
Users
Method	Endpoint	Description
GET	/users/me	Get logged-in user profile
PUT	/users/update	Update profile data
🎯 Why This Project Is Recruiter-Ready
✔ Demonstrates real engineering architecture
✔ Uses modern production technologies
✔ Clean backend with NestJS modules/services
✔ Strong TypeScript everywhere
✔ Modular & scalable
✔ Realistic UI/UX
✔ Database-backed authentication
✔ Ready for deployment (Docker/CI/CD)

This project shows you understand end-to-end full-stack systems, not just small CRUD apps.

🌟 Future Enhancements

AI-powered mentor recommendations

Neo4j graph database integration

Team dashboard with charts (ECharts / Recharts)

Admin panel

Skill heatmaps

Role-based access

👤 Author

Nishant Landage
🇬🇧 Nottingham, United Kingdom
Full-Stack Developer

GitHub: https://github.com/landagenishant25-afk
