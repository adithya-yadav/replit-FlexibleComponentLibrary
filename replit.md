# Overview

This is a full-stack web application built with React, Express, and PostgreSQL. The project follows a modern monorepo structure with a shared client-server architecture. It uses TypeScript throughout for type safety and includes a comprehensive UI component library built on top of shadcn/ui and Radix UI primitives.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management
- **Styling**: 
  - Tailwind CSS for utility-first styling
  - CSS Modules for component-specific styles
  - Custom CSS variables for theming
- **UI Components**: 
  - shadcn/ui component library with Radix UI primitives
  - Custom component library with modular architecture
- **Development**: Hot module replacement and runtime error overlay via Vite plugins

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon serverless PostgreSQL
- **Storage Layer**: Abstracted storage interface with in-memory fallback
- **API Design**: RESTful API with `/api` prefix
- **Development**: Custom Vite integration for SSR-like development experience

### Database Schema
- **ORM**: Drizzle ORM for type-safe database operations
- **Migrations**: Drizzle Kit for schema management
- **Current Schema**: Basic user table with username/password fields
- **Validation**: Zod schemas for runtime type validation

## Key Components

### Shared Layer
- **Schema Definitions**: TypeScript types and Zod validation schemas
- **Type Safety**: Shared types between client and server

### UI Component Library
The application includes a comprehensive component library with two layers:
1. **Base UI Components** (shadcn/ui): Low-level primitives from Radix UI
2. **Custom Library Components**: Higher-level, styled components including:
   - Button with multiple variants and loading states
   - Typography system with semantic variants
   - Layout components (Grid, Flex, Space, Layout, Splitter)
   - Navigation components (FloatButton)
   - Visual elements (Divider, Icon)

### Storage Abstraction
- **Interface-based Design**: `IStorage` interface for CRUD operations
- **Current Implementation**: In-memory storage for development
- **Future-ready**: Designed to easily swap in database-backed storage

## Data Flow

1. **Client Requests**: React components use TanStack Query for data fetching
2. **API Layer**: Express routes handle HTTP requests with `/api` prefix
3. **Storage Layer**: Abstracted storage interface handles data persistence
4. **Response**: JSON responses with error handling middleware
5. **Client State**: TanStack Query manages caching and synchronization

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL driver
- **drizzle-orm**: Type-safe ORM
- **@tanstack/react-query**: Server state management
- **wouter**: Lightweight React router

### UI Dependencies
- **@radix-ui/***: Comprehensive set of UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe component variants
- **lucide-react**: Icon library

### Development Dependencies
- **vite**: Build tool and dev server
- **typescript**: Type checking
- **@replit/vite-plugin-***: Replit-specific development tools

## Deployment Strategy

### Build Process
- **Frontend**: Vite builds React app to `dist/public`
- **Backend**: esbuild bundles Express server to `dist/index.js`
- **Database**: Drizzle migrations applied via `db:push` script

### Environment Configuration
- **Development**: Vite dev server with Express API integration
- **Production**: Static file serving with Express backend
- **Database**: Environment variable-based configuration

### Scripts
- `dev`: Development mode with hot reloading
- `build`: Production build for both client and server
- `start`: Production server startup
- `db:push`: Database schema migration

The architecture emphasizes type safety, developer experience, and modularity while maintaining a clean separation between client and server concerns.