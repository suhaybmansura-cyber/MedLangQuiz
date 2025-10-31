# Medical Learning Platform

## Overview

A gamified medical learning platform featuring an Arabic RTL interface with English medical content. The application combines Duolingo-style progression mechanics with medical education, offering lessons across various medical disciplines (anatomy, pharmacology, pathology, etc.). Users progress through questions, earn XP, maintain streaks, and unlock achievements while learning medical concepts.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR and optimized production builds
- Wouter for lightweight client-side routing (2 main routes: home and lesson pages)

**UI Component System**
- shadcn/ui (New York style) with Radix UI primitives for accessible, customizable components
- Tailwind CSS for utility-first styling with custom design tokens
- RTL-first design approach with bidirectional text support (Arabic UI, English content)
- Custom typography system: Cairo/Tajawal for Arabic, Inter/Nunito for English

**State Management**
- TanStack React Query (v5) for server state management and data caching
- Zustand with persist middleware for client-side user state (userId, username, xp, level, streak)
- No global Redux-style store; component state handled locally

**Design Principles**
- Gamification through visible XP, levels, streaks, and achievement badges
- Duolingo-inspired visual hierarchy and progression flow
- Consistent spacing using Tailwind units (2, 4, 6, 8, 12, 16)
- Hover and active elevation effects for interactive elements

### Backend Architecture

**Server Framework**
- Express.js with TypeScript running on Node.js
- Custom middleware for request logging with timing and response capture
- Development mode uses Vite middleware for SSR and HMR integration
- Production mode serves pre-built static assets

**API Structure**
- RESTful endpoints under `/api` namespace:
  - `GET /api/lessons` - Fetch all lessons
  - `GET /api/lessons/:id` - Fetch specific lesson
  - `GET /api/lessons/:id/questions` - Fetch questions for a lesson
  - `POST /api/progress` - Update user lesson progress
- Zod schemas for runtime request validation
- In-memory storage implementation (MemStorage class) for development

**Data Models**
- User: id, username, password, xp, level, streak
- Lesson: id, titleAr, titleEn, category, icon, xp, questionsCount, completed, locked, progress
- Question: id, lessonId, type (multiple-choice/true-false/fill-blank), questionText, options, correctAnswer, explanationAr, explanationEn
- UserProgress: userId, lessonId, completed, score, attempts

### Data Storage Solutions

**Database Configuration**
- Drizzle ORM configured for PostgreSQL with schema-first approach
- Schema defined in `shared/schema.ts` using Drizzle's pg-core
- Connection via `@neondatabase/serverless` for Neon PostgreSQL compatibility
- Database URL expected in `DATABASE_URL` environment variable
- Migration output directory: `./migrations`

**Current Implementation**
- In-memory storage (MemStorage) used for development/demo with mock data
- Mock data includes anatomy, pharmacology, and pathology lesson categories
- Designed to be swapped with actual database implementation without API changes

### External Dependencies

**Third-Party Services**
- Neon PostgreSQL (via `@neondatabase/serverless`) - Serverless Postgres database
- Google Fonts API - Cairo, Tajawal (Arabic), Inter, Nunito (English) font families

**UI Libraries**
- Radix UI primitives (20+ component packages) for accessible UI primitives
- Lucide React for consistent iconography
- cmdk for command palette functionality
- embla-carousel-react for carousel components
- react-day-picker for calendar/date selection
- vaul for drawer components

**Development Tools**
- Replit-specific plugins for development banner, error overlay, and cartographer
- TypeScript for static type checking
- Drizzle Kit for database migrations and schema management
- PostCSS with Tailwind CSS and Autoprefixer for styling

**Session Management**
- connect-pg-simple configured for PostgreSQL session storage (though not actively used in current implementation)
- Session state currently handled client-side via Zustand persist

**Validation & Forms**
- Zod for schema validation and type inference
- drizzle-zod for generating Zod schemas from Drizzle tables
- @hookform/resolvers for React Hook Form + Zod integration
- react-hook-form for form state management