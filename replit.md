# AquaTrack - Water Usage & Conservation Management

## Overview

AquaTrack is a fully functional web application that helps communities and institutions monitor and manage daily water consumption. Users can log water usage entries, visualize consumption trends through interactive charts, receive conservation tips, and generate usage reports to promote sustainable water management.

The system is built as a full-stack TypeScript application with a React frontend and Express backend, using in-memory storage for data persistence within the session.

## Current Status

**Completed Features:**
- ✅ Water usage entry form with date picker, location selector, and volume input
- ✅ Real-time dashboard with metrics (Today's Usage, Weekly Average, Monthly Total, Total Entries)
- ✅ Interactive charts showing daily, weekly, and monthly usage trends
- ✅ Automated high-usage alerts when daily consumption exceeds 1,500 liters
- ✅ Weekly and monthly usage reports with totals and averages
- ✅ Conservation tips section with categorized recommendations
- ✅ Light/dark mode theme toggle with localStorage persistence
- ✅ Fully responsive design for mobile, tablet, and desktop
- ✅ End-to-end tested and verified working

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

## Data Model

**WaterUsageEntry Schema** (`shared/schema.ts`):
- `id` (varchar, UUID): Auto-generated primary key
- `date` (date): Date of water usage in YYYY-MM-DD format
- `location` (text): Department or building location (Building A, Building B, Cafeteria, Gym, Outdoor/Landscaping)
- `volume` (integer): Water volume in liters

**Type Safety**:
- Shared TypeScript types between frontend and backend
- Zod validation on API requests using `insertWaterUsageEntrySchema`
- Drizzle ORM schema for future database migration

## API Endpoints

All endpoints use `/api` prefix:

**GET /api/entries**
- Returns all water usage entries sorted by date (newest first)
- Response: Array of WaterUsageEntry objects

**POST /api/entries**
- Creates a new water usage entry
- Request body: `{ date: "YYYY-MM-DD", location: string, volume: number }`
- Response: 201 with created entry | 400 with validation error

**GET /api/entries/:id**
- Retrieves a specific entry by ID
- Response: 200 with entry | 404 if not found

**PUT /api/entries/:id**
- Updates an existing entry
- Request body: Partial entry data
- Response: 200 with updated entry | 404 if not found

**DELETE /api/entries/:id**
- Deletes an entry
- Response: 204 on success | 404 if not found

## Storage Implementation

**Current**: In-memory storage using MemStorage class
- Data persists within the application session
- Entries stored in a Map with UUID keys
- Automatic date-based sorting for retrieval
- Complete CRUD operations: create, read, update, delete

**Future Migration Path**:
- Database schema already defined using Drizzle ORM
- Ready to migrate to PostgreSQL when persistence across sessions is needed
- Environment variable `DATABASE_URL` for database connection (not currently used)

## External Dependencies

### UI Libraries
- Radix UI primitives (20+ component packages) for accessible headless components
- Recharts for interactive data visualization (line charts, bar charts)
- Lucide React for icon components
- date-fns for date manipulation and formatting
- Shadcn UI components (Card, Button, Form, Tabs, Calendar, etc.)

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

## Key Features Explained

### Water Usage Logging
- Users select a date using an interactive calendar picker
- Choose from predefined locations (Building A, Building B, Cafeteria, Gym, Outdoor/Landscaping)
- Enter water volume in liters
- Form validates all fields before submission
- Success/error toast notifications provide immediate feedback
- Form clears automatically after successful submission

### Real-Time Dashboard
- **Metrics**: Four key statistics update instantly when new entries are logged
  - Today's Usage: Sum of all entries for current date
  - Weekly Average: Average daily usage over last 7 days
  - Monthly Total: Sum of all entries from last 30 days
  - Total Entries: Count of all logged entries
- **Charts**: Interactive visualizations with tabbed interface
  - Daily: Line chart showing usage for last 7 days
  - Weekly: Bar chart comparing usage across last 4 weeks
  - Monthly: Bar chart displaying usage over last 6 months
- **Alerts**: Automatic detection of high usage days
  - Triggers when daily total exceeds 1,500 liters
  - Shows aggregated daily total and number of entries
  - Dismissible alert banner at top of dashboard

### Reports Section
- Weekly Report: Last 7 days total, daily average, and period label
- Monthly Report: Last 30 days total, daily average, and period label
- Export button prepared for future CSV/PDF export functionality

### Conservation Tips
- Six actionable water-saving recommendations
- Categorized as Indoor or Outdoor
- Impact level badges (High, Medium, Low)
- Topics include leak repair, low-flow installations, timing strategies
- Card-based layout with hover interactions

### Theme Support
- Light/dark mode toggle in header
- Theme preference persists in localStorage
- Smooth transitions between themes
- All components, charts, and UI elements fully styled for both modes
- Water-themed color palette (teal/blue primary colors)