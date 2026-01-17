# Character Management - Frontend

Next.js frontend for Character Management Application.

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Query** - Data fetching & caching
- **GraphQL Codegen** - Type generation
- **nuqs** - URL state management

## Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Home page
│   ├── components/
│   │   ├── CharacterCard.tsx  # Character card component
│   │   ├── CharacterGrid.tsx  # Characters grid with data fetching
│   │   └── Filters.tsx        # Filter controls
│   ├── generated/
│   │   └── graphql.ts         # Auto-generated types & hooks
│   ├── graphql/
│   │   └── characters.graphql # GraphQL queries
│   └── lib/
│       ├── graphql-client.ts  # GraphQL client
│       ├── providers.tsx      # React Query & nuqs providers
│       └── query-client.ts    # Query client config
├── codegen.ts                 # GraphQL Codegen config
└── package.json
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install --legacy-peer-deps
```

### 2. Setup Environment

```bash
cp .env.example .env.local
```

### 3. Generate GraphQL Types

> **Note:** Backend must be running before this step

```bash
npm run codegen
```

### 4. Start Development Server

```bash
npm run dev
```

Application will run on: **http://localhost:3001**

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run codegen` | Generate GraphQL types |

## Features

### Character Display
- Grid layout with character cards
- Image, name, status, gender, description
- Responsive design

### Filtering
- **Status Filter:** Alive, Dead, Unknown
- **Gender Filter:** Male, Female, Unknown
- **Search:** Search by name or description

### URL State Management
- Filters sync with URL query parameters
- Shareable URLs with filters
- Browser back/forward navigation support

Example URLs:
- `http://localhost:3001` - All characters
- `http://localhost:3001?status=ALIVE` - Alive characters
- `http://localhost:3001?gender=MALE&status=ALIVE` - Alive male characters
- `http://localhost:3001?search=Rick` - Search for "Rick"

## Data Flow

```
User changes filter
       ↓
nuqs updates URL
       ↓
Component reads URL params
       ↓
React Query fetches from GraphQL API
       ↓
UI updates with new data
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| NEXT_PUBLIC_GRAPHQL_URL | GraphQL API endpoint | `http://localhost:4000/graphql` |

## GraphQL Codegen

Types and hooks are auto-generated from the backend schema.

To regenerate after backend changes:

```bash
npm run codegen
```

Generated files:
- `src/generated/graphql.ts` - Types, enums, and React Query hooks

## Dependencies

### Main Dependencies
- `next` - React framework
- `react` - UI library
- `@tanstack/react-query` - Data fetching
- `graphql-request` - GraphQL client
- `nuqs` - URL state management

### Dev Dependencies
- `@graphql-codegen/cli` - Code generation
- `tailwindcss` - CSS framework
- `typescript` - Type checking
