## Lead Management Dashboard (Mini CRM)

A full-stack mini CRM dashboard built using React, Node.js, Express, and MongoDB Atlas.
It supports lead management with server-side search, filtering, sorting, pagination, and a responsive UI.

### Tech Stack
## Frontend

React (Vite)

Tailwind CSS

Axios

React Router

React Toastify

Lucide Icons

## Backend

Node.js

Express.js

MongoDB Atlas (Free Tier)

Mongoose

dotenv

## Features

Dummy login authentication

Responsive dashboard (mobile + desktop)

## Leads table with:

Search

Filter by stage

Sorting

Server-side pagination

## Lead analytics:

Total leads

Converted leads

Leads by stage

Toast notifications

Mobile sidebar with hamburger menu

Seeded database with 500+ dummy leads

## Demo Credentials
Username: admin
Password: admin123

### Environment Variables
## Backend (backend/.env)
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string

## Frontend (frontend/.env)
VITE_API_BASE_URL=http://localhost:5000/api

## Database Seeding (Dummy Leads)

To seed 500 dummy leads:

cd backend
npm install
node seed/seedLeads.js


This will populate the database with randomly generated leads.

### Run Locally
## Backend
cd backend
npm install
npm run dev

## Frontend
cd frontend
npm install
npm run dev
