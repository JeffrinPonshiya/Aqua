# AquaTrack - Water Usage & Conservation Management

## Overview

AquaTrack is a web application designed to help communities and institutions monitor and manage daily water consumption. The application provides tools for tracking water usage trends, receiving conservation tips, and reducing water waste through data-driven insights.

The system is built as a full-stack TypeScript application with a React frontend and Express backend, following modern web development practices with a focus on clean architecture and user experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server, providing fast hot module replacement
- Wouter for client-side routing (lightweight alternative to React Router)
- TanStack Query (React Query) for server state management and data fetching

**UI Component System**
- Shadcn UI components built on Radix UI primitives for accessible, composable components
- Tailwind CSS for utility-first styling with custom design system
- Material Design 3 principles with inspiration from Linear and Notion for information-dense dashboards
- Inter font for primary typography, Roboto Mono for numerical data
- Light/dark mode support with theme persistence in localStorage

**State Management**
- TanStack Query for server state (water usage entries, reports)
- React hooks for local component state
- No global state management library needed due to server-centric data approach

**Data Visualization**
- Recharts library for rendering charts (line charts for daily trends, bar charts for weekly comparisons)
- Custom calculation utilities for aggregating water usage data by day, week, and month

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for the REST API
- ESM modules for modern JavaScript support
- Custom middleware for request logging and JSON parsing with raw body preservation

**API Design**
- RESTful endpoints for CRUD operations on water usage entries
- Endpoints: GET /api/entries, GET /api/entries/:id, POST /api/entries, PUT /api/entries/:id, DELETE /api/entries/:id
- Zod schema validation on all incoming data using drizzle-zod integration
- Error handling with appropriate HTTP status codes

**Storage Layer**
- In-memory storage implementation (MemStorage class) for development
- Interface-based design (IStorage) allowing easy swap to database storage
- Drizzle ORM configured for PostgreSQL (via Neon serverless driver)
- Schema defined with Drizzle supporting UUID primary keys, dates, locations, and volume measurements

**Development Experience**
- Vite middleware mode integration for seamless frontend-backend development
- Hot module replacement for both client and server code
- Custom logging with timestamp formatting
- Replit-specific plugins for error overlays and development banners

### Design System

**Color Scheme**
- CSS custom properties for theming with HSL color values
- Separate color definitions for light and dark modes
- Semantic color tokens (primary, secondary, destructive, muted, accent)
- Card and popover variants with distinct borders and backgrounds

**Component Hierarchy**
- Card-based layouts with consistent shadow and border treatments
- Metric cards displaying key statistics with trend indicators
- Alert banners for critical notifications (warning, info, critical types)
- Conservation tip cards with impact badges and category labels
- Form components with date pickers, select dropdowns, and input validation

**Responsive Design**
- Mobile-first approach with breakpoints at 768px (md) and 1024px (lg)
- Grid layouts that collapse to single columns on mobile
- Touch-friendly component sizing (minimum touch target of 44px)
- Horizontal scroll for tables on mobile devices

### Data Flow

**Client-Side Data Fetching**
- TanStack Query handles caching, background refetching, and optimistic updates
- Custom queryClient configuration with infinite stale time and disabled automatic refetching
- API request wrapper with credential inclusion and error handling

**Form Submission**
- React Hook Form with Zod resolver for client-side validation
- Mutations trigger query invalidation to refresh displayed data
- Toast notifications for success/error feedback

**Data Processing**
- Utility functions calculate daily, weekly, and monthly aggregates from raw entries
- Date-fns library for date manipulation and formatting
- Filtering and sorting performed client-side after data fetch

## External Dependencies

### Database
- PostgreSQL via Neon serverless driver (@neondatabase/serverless)
- Drizzle ORM for type-safe database queries and migrations
- Database connection string configured via DATABASE_URL environment variable
- Migration files stored in /migrations directory

### UI Libraries
- Radix UI primitives (20+ component packages) for accessible headless components
- Recharts for data visualization
- Lucide React for icon components
- date-fns for date manipulation
- cmdk for command palette functionality

### Development Tools
- tsx for running TypeScript in Node.js during development
- esbuild for production server bundling
- Drizzle Kit for database schema management and migrations
- Vite plugins for Replit integration (cartographer, dev-banner, runtime-error-modal)

### Validation & Type Safety
- Zod for runtime schema validation
- drizzle-zod for automatic schema generation from database models
- TypeScript strict mode enabled across the entire codebase

### Form Handling
- React Hook Form for performant form state management
- @hookform/resolvers for Zod integration

### Session Management
- connect-pg-simple for PostgreSQL-backed session storage (configured but not actively used in current implementation)
- Express session middleware support prepared for future authentication