# Medical Learning Platform

## Overview

A gamified medical learning platform featuring an Arabic RTL interface with English medical content. The application combines Duolingo-style progression mechanics with medical education, offering lessons across various medical disciplines (anatomy, pharmacology, pathology, etc.). Users progress through questions, earn XP, maintain streaks, and unlock achievements while learning medical concepts.

## Recent Changes

**October 31, 2025** - Full application implementation completed
- Created complete backend with in-memory storage for lessons, questions, and user progress
- Implemented RESTful API endpoints for lesson management and progress tracking
- Built frontend with React Query integration for real-time data fetching
- Added Zustand state management for user XP, level, and streak persistence
- Tested complete learning flow end-to-end with automated tests

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR and optimized production builds
- Wouter for lightweight client-side routing (home and lesson pages)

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
  - `POST /api/progress` - Update user lesson progress (returns XP earned)
  - `POST /api/user/progress` - Update user XP, level, and streak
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
- Mock data includes:
  - 6 lessons across anatomy (3), pharmacology (2), and pathology (1)
  - 20 medical questions covering cardiac anatomy, respiratory system, antibiotics, and cardiac pathology
  - Sequential lesson unlocking: completing a lesson unlocks the next one
- Designed to be swapped with actual database implementation without API changes

### External Dependencies

**Third-Party Services**
- Neon PostgreSQL (via `@neondatabase/serverless`) - Serverless Postgres database (configured, not actively used)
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

**State Management**
- Zustand 5.0+ for lightweight client-side state management with persist middleware
- Session state handled client-side with localStorage persistence

**Validation & Forms**
- Zod for schema validation and type inference
- drizzle-zod for generating Zod schemas from Drizzle tables
- @hookform/resolvers for React Hook Form + Zod integration
- react-hook-form for form state management

## Key Features Implemented

### Core Learning Flow
1. **Lesson Selection**: Browse lessons by category (anatomy, pharmacology, pathology) with lock/unlock progression
2. **Question Flow**: Answer multiple-choice and true/false questions with instant feedback
3. **Progress Tracking**: XP accumulation, level advancement, and lesson completion tracking
4. **Achievements**: Badge system that unlocks based on milestones (1st lesson, 3rd lesson, 5th lesson)

### Gamification Elements
- XP points earned based on lesson performance (accuracy × base XP)
- Level system (500 XP per level)
- Streak tracking (not yet implemented with daily persistence)
- Daily goal progress (100 XP target)
- Star ratings based on accuracy (90%+ = 3 stars, 70%+ = 2 stars, else 1 star)

### User Interface
- Complete RTL Arabic interface with English medical content
- Responsive design for mobile and desktop
- Three main tabs: الدروس (Lessons), التقدم (Progress), الإنجازات (Achievements)
- Interactive question cards with visual feedback
- Lesson completion modal with XP celebration

## Testing Coverage

End-to-end test completed covering:
- Homepage navigation and lesson browsing
- Lesson selection and question flow
- Answer submission and feedback display
- Lesson completion and XP rewards
- Progress dashboard updates
- Achievement unlocking

All tests passed successfully with no critical issues identified.

## Future Enhancements

Potential next phase features:
- Persistent database integration to replace in-memory storage
- User authentication and multi-user support
- Spaced repetition algorithm for optimal learning retention
- Leaderboards and social features
- Audio pronunciations for medical terminology
- Adaptive difficulty based on performance
- More comprehensive medical curriculum (100+ lessons)
- Streak persistence with daily check-ins
