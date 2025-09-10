# Subtaskr MVP Guide

## Project Overview

**Subtaskr** is an AI-powered web app that helps users break down big projects into actionable steps, generate AI-friendly prompts for each step, and produce structured project summaries.

## Core Features (MVP)

### 1. Break Down
- AI-generated subtask decomposition
- Convert high-level project descriptions into actionable tasks
- Priority and time estimation for each task

### 2. Promptify  
- AI prompt generation for individual tasks
- Optimized prompts for AI assistance
- Context-aware prompt suggestions

### 3. Smart Summary
- Markdown-style project overview generation
- Progress tracking and status updates
- Resource and timeline summaries

## Target Users

- Solo developers and creators
- Project managers
- Students and researchers
- Anyone working on complex projects

## Technical Architecture

### Frontend
- Next.js 14+ with App Router
- TypeScript for type safety
- Tailwind CSS for styling
- shadcn/ui for component library

### Backend
- Next.js API routes
- Prisma ORM for database operations
- Clerk for authentication
- Stripe for payments

### Database
- PostgreSQL via Supabase
- User management
- Project and task storage
- AI artifact storage

### AI Integration
- OpenAI GPT-4 for primary AI features
- Gemini 2.0 Flash as fallback
- Vercel AI SDK for streaming responses

## User Flow

1. **Sign Up/Login**: Email-based authentication via Clerk
2. **Create Project**: Enter project description and goals
3. **Break Down**: AI generates actionable subtasks
4. **Promptify**: Generate AI-optimized prompts for tasks
5. **Track Progress**: Update task status and completion
6. **Smart Summary**: Generate project overview and reports

## Monetization

- Freemium model with usage limits
- Premium subscription for unlimited usage
- Stripe integration for payments and billing

## Success Metrics

- User registration and retention
- Project creation and completion rates
- AI feature usage and satisfaction
- Conversion to paid plans

## Future Enhancements

- Team collaboration features
- Advanced AI models and customization
- Integration with project management tools
- Mobile app development
