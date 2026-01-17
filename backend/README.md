# Character Management API - Backend

NestJS GraphQL API for Character Management Application.

## Tech Stack

- **NestJS** - Node.js framework
- **GraphQL** - API query language
- **Prisma** - ORM for database access
- **SQLite** - Database (can be changed to PostgreSQL)

## Project Structure

```
backend/
├── prisma/
│   ├── schema.prisma      # Database schema
│   ├── seed/seed.ts       # Database seeder
│   └── migrations/        # Database migrations
├── src/
│   ├── character/         # Character module
│   │   ├── character.entity.ts      # GraphQL type
│   │   ├── character.service.ts     # Business logic
│   │   ├── character.resolver.ts    # GraphQL resolver
│   │   └── dto/                     # Input types
│   ├── prisma/            # Prisma module
│   ├── app.module.ts      # Root module
│   └── main.ts            # Entry point
└── package.json
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup Environment

```bash
cp .env.example .env
```

### 3. Run Database Migration

```bash
npx prisma migrate dev
```

### 4. Seed Database

```bash
npx prisma db seed
```

### 5. Start Development Server

```bash
npm run start:dev
```

Server will run on: **http://localhost:4000/graphql**

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run start:dev` | Start development server with hot reload |
| `npm run start` | Start production server |
| `npm run build` | Build for production |
| `npx prisma migrate dev` | Run database migrations |
| `npx prisma db seed` | Seed database with sample data |
| `npx prisma studio` | Open Prisma Studio GUI |

## GraphQL API

### Queries

#### Get All Characters

```graphql
query {
  characters {
    id
    image
    name
    status
    gender
    description
  }
}
```

#### Get Characters with Filters

```graphql
query {
  characters(filter: { status: ALIVE, gender: MALE, search: "Rick" }) {
    id
    name
    status
    gender
  }
}
```

#### Get Single Character

```graphql
query {
  character(id: 1) {
    id
    name
    status
    gender
    description
  }
}
```

### Filter Options

| Field | Type | Values |
|-------|------|--------|
| status | Enum | `ALIVE`, `DEAD`, `UNKNOWN` |
| gender | Enum | `MALE`, `FEMALE`, `UNKNOWN` |
| search | String | Search in name and description |

## Data Model

### Character

| Field | Type | Description |
|-------|------|-------------|
| id | Int | Primary key (auto-increment) |
| image | String | Image URL |
| name | String | Character name |
| status | String | ALIVE, DEAD, UNKNOWN |
| gender | String | MALE, FEMALE, UNKNOWN |
| description | String | Character description |
| createdAt | DateTime | Creation timestamp |
| updatedAt | DateTime | Last update timestamp |

## Architecture

```
GraphQL Query
     ↓
Resolver (handles query)
     ↓
Service (business logic)
     ↓
Prisma (database access)
     ↓
SQLite Database
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| DATABASE_URL | Database connection string | `file:./dev.db` |
| PORT | Server port | `4000` |
