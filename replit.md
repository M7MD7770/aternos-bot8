# BotManager

## Overview

BotManager is a full-stack web application for managing automated Minecraft bot instances. Users can create, configure, start/stop, and delete bots that connect to Minecraft servers using the mineflayer library. The application provides a modern dashboard interface to monitor and control multiple bot instances with configurable behaviors (jumping, hitting, looking).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack Query (React Query) for server state with 5-second polling for live status updates
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom dark theme configuration using CSS variables
- **Form Handling**: React Hook Form with Zod validation via @hookform/resolvers
- **Build Tool**: Vite with path aliases (@/, @shared/, @assets/)

### Backend Architecture
- **Framework**: Express.js 5 running on Node.js
- **Language**: TypeScript with ESM modules
- **API Pattern**: RESTful endpoints defined in shared/routes.ts with Zod schemas for type-safe request/response validation
- **Bot Management**: mineflayer library for Minecraft bot instances, managed in-memory with a Map

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: shared/schema.ts defines the `bots` table
- **Migrations**: Drizzle Kit for schema management (`npm run db:push`)

### Shared Code Pattern
The `shared/` directory contains code used by both frontend and backend:
- `schema.ts`: Database schema and Zod validation schemas
- `routes.ts`: API route definitions with path patterns and Zod schemas for type safety across the stack

### Build System
- **Development**: tsx for TypeScript execution, Vite dev server with HMR
- **Production**: Custom build script using esbuild for server bundling and Vite for client, outputs to `dist/`

## External Dependencies

### Database
- PostgreSQL via `pg` driver
- Connection configured through `DATABASE_URL` environment variable
- Session storage: connect-pg-simple for Express sessions (available but may not be currently used)

### Minecraft Integration
- **mineflayer**: Node.js library for creating Minecraft bots
- Bot instances connect to user-specified Minecraft servers with configurable username and version

### UI Libraries
- Radix UI: Full suite of accessible, unstyled primitives
- Lucide React: Icon library
- date-fns: Date formatting utilities
- class-variance-authority + clsx + tailwind-merge: Styling utilities

### Development Tools
- Replit-specific Vite plugins for development experience (cartographer, dev-banner, runtime-error-modal)