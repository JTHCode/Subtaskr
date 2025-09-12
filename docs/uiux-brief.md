# UI/UX Brief — Subtaskr

This document defines the **design principles, patterns, and standards** for Subtaskr.  
It consolidates accessibility, theming, motion, and UI patterns so all work stays **consistent, modern, and developer-friendly**.  

Cursor AI should use this document as the **primary reference** when working on design-related tasks.  
For detailed specifications, see:  
- [docs/design-tokens.md](docs/design-tokens.md) → Colors, typography scale, spacing, radii, shadows, z-layers, motion tokens  
- [docs/typography.md](docs/typography.md) → Type families, weights, responsive scale  
- [docs/layout.md](docs/layout.md) → Defines the app layout system, grids, and responsive breakpoints
- [docs/mvp-guide.md](docs/mvp-guide.md) → General summaries of project info and user flow
- [docs/icon-assignments.md](docs/icon-assignments.md) → Defines the icon mappings
docs\icon-assignments.md
---

## 🌟 North Star UX Statement

*"Subtaskr’s UX should feel **calm, clear, and empowering**. Users should never feel lost in a project. Each action is one click away, modals and flows are predictable, and AI outputs are presented with clarity and choice."*

---

## 1. Accessibility Standards

- **Compliance:** WCAG 2.2 AA  
- **Key Criteria:**
  - Target size: min 24px (touch), 44px recommended
  - Focus indicators: visible, accent-colored outline or border
  - Keyboard navigation: predictable tab order
  - Light/Dark theme toggle
  - Esc key closes modals, focus trapping enforced

---

## 2. Modal & Dialog Patterns

**ARIA Requirements**: `role="dialog"`, `aria-modal="true"`, focus trapping, inert background.  

**Default Sizes**  
- **Small (sm)**: 400–480px (login/register, confirms)  
- **Medium (md)**: 600–720px (Promptify, paywall)  
- **Large (lg)**: 800–960px or 80% viewport (Break Down, content-heavy)  
- **Mobile**: Always full-width, near full-height drawer  

**Focus Placement Rules**  
- **Promptify modal** → focus on *prompt textarea*  
- **Paywall dialog** → focus on *primary plan button*  
- **Log in/Register modal** → focus on *email input field*  
- **Fallback** → focus on modal heading  

---

## 3. Empty & Error States

**Purpose:** Reduce friction, encourage next steps, provide clarity.  

**Patterns**  
- **Empty dashboard** → “Create your first project” CTA  
- **Empty task view** → “Break Down your first step” CTA  
- **Error states** → retry option + support link  

**Copy Examples**  
- 404 / Missing → “This page wandered off into a side quest.”  
- Network → “Connection hiccup — even Wi-Fi needs a coffee break.”  
- General → “Glitch in the matrix. Reload and carry on.”  

---

## 4. Command Palette (⌘K / Ctrl+K)

**Why:** Fast navigation, discoverability, and power-user workflows.  

**Functions Exposed**  
- Create project, open project, search tasks  
- Run “Break Down” / “Promptify” actions  
- Undo/Redo, copy/paste tasks  
- Toggle dark/light mode  

**Keyboard Shortcuts**  

| Action                | Mac            | Windows/Linux   |
|-----------------------|---------------|----------------|
| **Global**            |               |                |
| Open Command Palette  | ⌘K            | Ctrl+K         |
| New Project           | ⌘N            | Ctrl+N         |
| Smart Summary         | ⌘⇧S           | Ctrl+Shift+S   |
| **Project Navigation**|               |                |
| Open Project Search   | ⌘O            | Ctrl+O         |
| Go to Dashboard       | ⌘B            | Ctrl+B         |
| **Tasks**             |               |                |
| Create New Task       | Enter          | Enter          |
| Indent / Subtask      | Tab            | Tab            |
| Outdent / Move Up     | ⇧Tab          | Shift+Tab      |
| Mark Complete         | ⌘Enter        | Ctrl+Enter     |
| Create Subtask        | ⌘⇧N           | Ctrl+Shift+N   |
| Delete Task           | Delete        | Delete/Backspace|
| **AI Actions**        |               |                |
| Break Down Task       | ⌘D            | Ctrl+D         |
| Promptify Task        | ⌘P            | Ctrl+P         |
| **Editing & History** |               |                |
| Undo                  | ⌘Z            | Ctrl+Z         |
| Redo                  | ⌘⇧Z           | Ctrl+Shift+Z / Ctrl+Y |
| Copy Task             | ⌘C            | Ctrl+C         |
| Paste Task            | ⌘V            | Ctrl+V         |

---

## 5. Checkout / Paywall UX

**Principles**  
- Mobile-first, ≤3 steps  
- Clear feature comparison  
- Inline upgrade prompts when limits reached  
- Trust cues: security badges, testimonials  

**Pricing Table Style**  
- 2–3 columns, equal height cards  
- Paid plan highlighted with accent border/tint  
- Free plan de-emphasized (neutral)  
- Elements: plan name, price, tagline, features, CTA  
- Styling: 2xl rounded corners, soft shadows, ample whitespace  
- Mobile: vertical stack, sticky CTA  

**Upsell Dialog Tone**  
- Voice: friendly, confident, never pushy  
- Emphasize empowerment (unlock, continue momentum)  
- Short and positive (1–2 sentences max)  
- CTA: clear primary (“Upgrade Now”), optional secondary (“See Plans”)  

---

## 6. Design Tokens & Theming

- Token hierarchy: Core → Semantic → Component  
- Supports light/dark/high-contrast modes  
- Color ramps, semantic mappings, typography, spacing, radii, shadows:  
  → See [docs/design-tokens.md](docs/design-tokens.md)  
- Font families and responsive scale:  
  → See [docs/typography.md](docs/typography.md)  

---

## 7. Motion & Micro-Interactions

**Principles**  
- Subtle, purposeful motion only  
- Reduced-motion support (`prefers-reduced-motion`)  
- Standard easing: ease-in-out, spring  

**Use Cases**  
- Modal open/close  
- Task reordering  
- Button hover/press  

Animation durations, easing curves, and motion tokens are defined in [docs/design-tokens.md](docs/design-tokens.md).  
