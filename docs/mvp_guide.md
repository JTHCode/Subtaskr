# Subtaskr MVP Outline

## 1. Project Overview

**Subtaskr** is an AI-powered web app that helps users break down big projects into clear, actionable steps.

The MVP will focus on **solo-user workflows**, offering three core features:

- **Break Down** – expand a step into smaller sub-steps
- **Promptify** – generate an AI-friendly prompt for a task/subtask
- **Smart Summary** – generate a project-wide summary (like a README)

---

## 2. Core Features (MVP Scope)

- **User Accounts**
    - Authentication: Email login (Clerk) ✅
    - Free plan vs. Paid plan (feature restrictions) ✅
- **Projects**
    - Create new project (title + description) ✅
    - View all projects (dashboard) ✅
    - Delete/reorder projects ✅
- **Tasks & Subtasks**
    - Nested hierarchy (task → subtask → sub-subtask) ✅
    - Add/edit/reorder tasks ✅
    - Break Down (AI-generated subtasks) ✅
- **Promptify**
    - Generate a tailored AI prompt for any task ✅
    - Display result in modal with copy-to-clipboard ✅
    - **AI provider** (Chat GPT 5-mini - https://ai-sdk.dev/)
- **Smart Summary**
    - Generate project summary (Markdown export style) ✅
    - Download/export summary (Markdown or PDF options) ✅
- **Payments**
    - Stripe integration (Checkout + Billing Portal) ✅
    - Free Plan: 1 project, limited 25x Break Down/ 10x Promptify/ 3x Summary
    - Paid Plan: multiple projects, increased usage 200x Break Down/ 75x Promptify/ 25x Summary (all limits are per month) ✅
    - $14.99/m or $11.99/m billed annually

---

## 3. Tech Stack (MVP)

- **Frontend:** Next.js (TypeScript, Tailwind, React, shadcn/ui) ✅
- **Backend:** Next.js Route Handlers (API) ✅
- **Database:** PostgreSQL (Supabase) ✅
- **ORM:** Prisma ✅
- **Auth:** Clerk (Email login) ✅
- **Payments:** Stripe ✅
- **AI Layer:** OpenAI API via Vercel AI SDK ✅ (Fall back Gemini 2.0 Flash)
- **Hosting:** Vercel (frontend + backend), Supabase (DB) ✅

---

## 4. Data Models (Initial Sketch)

- **User**: id, email, plan, stripeCustomerId, createdAt, updatedAt
- **Project**: id, userId, title, description, createdAt, updatedAt
- **Task**: id, projectId, parentTaskId?, title, details, orderIndex, createdAt, updatedAt
- **AIArtifact**: id, taskId, type (prompt, summary), content, model, createdAt
- **PlanUsage**: userId, breakdownCount, promptifyCount, summaryCount, resetDate

---

## 5. User Flow (MVP)

1. User signs up with email ✅
2. User creates a project with title + description ✅
3. Subtaskr auto-generates an initial roadmap (AI) ✅
4. User expands tasks with **Break Down** ✅
5. User generates prompts with **Promptify** ✅
6. User clicks **Smart Summary** to export a Markdown-style overview ✅
7. If free plan limits exceeded → upgrade prompt → Stripe Checkout ✅

---

## 6. Non-Goals (for MVP)

- No team/collaborative projects (solo only)
- No mobile app (responsive web only)
- No offline support

---

## 7. Timeline (from Roadmap)

- **Sep–Oct 2025:** Requirements, design, backend/frontend foundations
- **Nov 2025:** Core features (Break Down, Promptify, Smart Summary)
- **Dec 2025:** Payments, QA, Deployment
- **Jan 2026:** Public beta launch