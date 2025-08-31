# Employee Registration System

## Overview

An employee registration system built with React, Express, and PostgreSQL that enables employees to register and verify their accounts through OTP (One-Time Password) verification. The application features a modern, responsive UI using shadcn/ui components and integrates with an external employee management API service for registration and OTP verification.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with three main pages: registration, OTP verification, and success
- **UI Components**: shadcn/ui component library with Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: React Hook Form for form handling and TanStack Query for server state management
- **Form Validation**: Zod schemas for type-safe form validation with Drizzle-Zod integration

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Development Server**: Uses Vite middleware in development for hot module replacement
- **API Design**: Minimal REST API with health check endpoint
- **Storage**: In-memory storage implementation with interface for future database integration
- **External Integration**: Frontend directly calls external API service for employee registration and OTP verification

### Data Storage Solutions
- **Database**: PostgreSQL configured with Drizzle ORM
- **Connection**: Neon Database serverless connection
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Current Storage**: Memory-based storage for development with database schema ready for production

### Authentication and Authorization
- **OTP Verification**: Email-based OTP system handled by external service
- **Session Management**: Uses localStorage for storing registration data between steps
- **No Traditional Auth**: System focuses on registration flow rather than ongoing authentication

### External Dependencies
- **Database**: Neon Database (PostgreSQL serverless)
- **External API**: Employee management service at `employee-repo.onrender.com` for registration and OTP verification
- **UI Library**: Radix UI for accessible component primitives
- **Form Handling**: React Hook Form with Zod resolvers for validation
- **HTTP Client**: Native fetch API for external service calls
- **Development Tools**: Replit-specific plugins for development environment integration

### Design Patterns and Decisions
- **Separation of Concerns**: Clear separation between frontend registration flow and external API integration
- **Type Safety**: Full TypeScript implementation with Zod schemas for runtime validation
- **Component Architecture**: Modular UI components following shadcn/ui patterns
- **Error Handling**: Centralized error handling with toast notifications for user feedback
- **Progressive Enhancement**: Form validation on both client and server sides
- **Responsive Design**: Mobile-first approach with Tailwind CSS breakpoints