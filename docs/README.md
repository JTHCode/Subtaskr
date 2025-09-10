# Subtaskr MVP

An AI-powered web app that helps users break down big projects into actionable steps, generate AI-friendly prompts for each step, and produce structured project summaries.

## Features

- **Break Down**: AI-generated subtask decomposition
- **Promptify**: AI prompt generation for tasks  
- **Smart Summary**: Markdown-style overview generation

## Tech Stack

- **Frontend**: Next.js (App Router, TypeScript, Tailwind, shadcn/ui)
- **Backend**: Next.js Route Handlers (API)
- **Database**: PostgreSQL via Supabase
- **ORM**: Prisma
- **Auth**: Clerk (email login)
- **Payments**: Stripe (Checkout + Billing Portal)
- **AI Layer**: OpenAI via Vercel AI SDK (fallback Gemini 2.0 Flash)
- **Hosting**: Vercel (frontend/backend), Supabase (database)

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables (see `.env.example`)
4. Set up the database: `npx prisma migrate dev`
5. Run the development server: `npm run dev`

## Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

- `DATABASE_URL`: PostgreSQL connection string
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`: Clerk public key
- `CLERK_SECRET_KEY`: Clerk secret key
- `STRIPE_SECRET_KEY`: Stripe secret key
- `STRIPE_WEBHOOK_SECRET`: Stripe webhook secret
- `OPENAI_API_KEY`: OpenAI API key
- `GEMINI_API_KEY`: Gemini API key (fallback)
- `NEXT_PUBLIC_APP_URL`: App URL

## Development

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run start`: Start production server
- `npm run lint`: Run ESLint
- `npx prisma studio`: Open Prisma Studio
- `npx prisma migrate dev`: Run database migrations

## Project Structure

```
/app
  /api          # API routes
  /dashboard    # Dashboard pages
  /projects     # Project pages
/components     # Reusable UI components
/lib
  /auth         # Authentication helpers
  /db           # Database configuration
  /stripe       # Stripe integration
  /ai           # AI service integration
/prisma         # Database schema and migrations
/docs           # Documentation
```

## License

MIT
