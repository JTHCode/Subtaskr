# Subtaskr – Project Rules

These rules apply across the entire Subtaskr codebase. Always follow them when generating, editing, or refactoring code.

---

## General Development
1. **TypeScript First**: Always write strongly typed code. Do not use `any` unless absolutely unavoidable.  
2. **App Router Only**: Use Next.js App Router (`/app`) with Server Components where possible. Never use the legacy Pages Router.  
3. **Directory Structure**: Follow the established structure:
   - `/app` → routes, server actions, API handlers  
   - `/components` → reusable UI (use shadcn/ui patterns)  
   - `/lib` → helpers (auth, db, stripe, ai, utils)  
   - `/prisma` → schema and migrations  
   - `/docs` → reference files (README, mvp_guide, uiux-brief, future docs)  
4. **No Hardcoding Secrets**: All secrets/keys must come from `process.env` with `.env.example` updated accordingly.  
5. **Always use Playwright for verification when making changes to the demo website or UI components**:
   - Playwright is configured to auto-start the dev server
   - Tests cover all demo pages, accessibility, and responsive design  
   - Use `npm run test:e2e:ui` for visual debugging
   - Screenshots are automatically captured for visual verification
   - All tests run across 5 different browsers/devices
   Testing Commands Available:
      - `npm run test:e2e` - Full test suite (headless)
      - `npm run test:e2e:ui` - Interactive mode with UI
      - `npm run test:e2e:headed` - Watch tests run in browser
      - `npm run test:e2e:debug` - Step-by-step debugging
   - Artifacts Generated:
      - Screenshots in `/screenshots/`
      - HTML reports in `playwright-report/`
      - Videos/traces on failures
---

## Frontend (Next.js + Tailwind + shadcn/ui)
- [docs/uiux-brief.md](docs/uiux-brief.md) → This document defines the **design principles, patterns, and standards** for Subtaskr. It consolidates accessibility, theming, motion, and UI patterns. Refer to this document for design related tasks first.

5. **Styling**: Use Tailwind for all styling. Prefer utility-first classes, avoid inline styles.  
6. **UI Components**: Use `shadcn/ui` for consistent design. Extend with custom components only if necessary.  
7. **State Management**: Use React hooks (or Server Actions where applicable). Avoid external state libraries unless scoped to a complex feature.  

---

## Backend & Database
8. **Database Access**: Use Prisma exclusively for database access. No raw SQL unless absolutely required.  
9. **Schema Consistency**: Models must align with MVP GUIDE (User, Project, Task, AIArtifact, PlanUsage). Changes require docs update in `/docs/mvp_guide.md`.  
10. **Supabase**: Treat Supabase only as the hosted Postgres layer; do not use it for auth or storage in this MVP.  

---

## Authentication & Authorization
11. **Auth Provider**: Use Clerk exclusively for user authentication (email login). Do not implement custom auth.  
12. **Auth Helpers**: Centralize auth logic in `/lib/auth.ts`. Never duplicate login/guard logic in components or routes.  

---

## Payments
13. **Stripe Only**: Use Stripe for payments and billing portal. Do not add alternate payment providers.  
14. **Separation**: Keep payment logic isolated in `/lib/stripe.ts` and API routes.  

---

## AI Integration
15. **Vercel AI SDK**: Always use Vercel AI SDK for OpenAI requests.  
16. **Fallback**: If OpenAI fails, fallback to Gemini 2.0 Flash. Ensure graceful error handling.  
17. **Streaming**: Prefer streaming responses for user-facing AI features (Break Down, Promptify).  

---

## Documentation & Project Hygiene
18. **Docs Directory**: All informative docs live in `/docs`. Keep `README.md`, `mvp_guide.md`, and `project_rules.md` updated.  
19. **Commit Messages**: Use descriptive messages (e.g., `feat: add promptify modal`, `chore: update prisma schema`). Avoid vague commits.  
20. **Comments & Clarity**: Document non-obvious logic. Use JSDoc/TSDoc for functions in `/lib`.  

---

## Future-Proofing
21. **Modularity**: Keep helpers and utilities small, reusable, and scoped. Avoid monolithic files.  
22. **Extensibility**: Design APIs and components with scalability in mind (e.g., tasks can have unlimited nesting).  
23. **Performance**: Optimize for simplicity and clarity first; handle performance tuning after MVP completion.  
