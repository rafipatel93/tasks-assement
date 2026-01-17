# Character Management Application

Full-stack application built with **Next.js** (Frontend) and **NestJS** (Backend) using **GraphQL**.

## Project Structure

```
├── backend/          # NestJS GraphQL API
│   └── README.md     # Backend documentation
├── frontend/         # Next.js Application
│   └── README.md     # Frontend documentation
└── README.md         # This file
```

## Tech Stack

### Backend
- NestJS
- GraphQL (Apollo Server)
- Prisma ORM
- SQLite

### Frontend
- Next.js 14
- React Query
- GraphQL Codegen
- nuqs (URL state)
- Tailwind CSS

## Quick Start

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
npx prisma migrate dev
npx prisma db seed
npm run start:dev
```

Backend runs on: **http://localhost:4000/graphql**

### 2. Frontend Setup

```bash
cd frontend
npm install --legacy-peer-deps
cp .env.example .env.local
npm run codegen
npm run dev
```

Frontend runs on: **http://localhost:3001**

## Features

- ✅ Character listing with images
- ✅ Filter by Status (Alive, Dead, Unknown)
- ✅ Filter by Gender (Male, Female, Unknown)
- ✅ Search by name and description
- ✅ URL-synced filters
- ✅ Server-side filtering via GraphQL
- ✅ Responsive design

## API Endpoints

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3001 |
| GraphQL API | http://localhost:4000/graphql |

## GraphQL Query Examples

```graphql
# Get all characters
query {
  characters {
    id
    name
    status
    gender
  }
}

# Get filtered characters
query {
  characters(filter: { status: ALIVE, gender: MALE }) {
    id
    name
  }
}

# Search characters
query {
  characters(filter: { search: "Rick" }) {
    id
    name
    description
  }
}
```

## Architecture

```
Frontend (Next.js)
       ↓
   GraphQL Query
       ↓
Backend (NestJS)
       ↓
   Prisma ORM
       ↓
   SQLite Database
```

## License

MIT
